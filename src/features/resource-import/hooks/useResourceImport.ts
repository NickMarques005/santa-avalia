import { useMemo, useState } from "react";
import {
  buildCsv,
  buildRejectedRowsCsv,
  CsvImportError,
  readCsvFile,
  type ImportIssue,
  type ParsedImportFile,
} from "@shared/lib/csv-import";
import { triggerDownload } from "@shared/lib/export/drivers/csvDriver";
import { nameKey } from "@shared/utils/string/nameKey";
import {
  PROJECT_IMPORT_COLUMNS,
  prepareProjectImport,
  type ProjectImportPreview,
} from "@/features/projects/helpers/import/projectCsvImport";
import {
  DISCIPLINE_IMPORT_COLUMNS,
  prepareDisciplineImport,
  type DisciplineImportPreview,
} from "@/features/disciplines/helpers/import/disciplineCsvImport";
import { useCreateManyEventDisciplines } from "@/features/disciplines/services/useCreateManyEventDisciplines.api";
import { useCreatePresentationDisciplines } from "@/features/presentations/services/presentation.api";
import { IMPORT_TEMPLATES, type ImportResourceKind } from "../constants/importTemplates";
import { useImportEventProjects, useImportPresentationProjects } from "../services/useImportProjects.api";

export type ImportOwner = { type: "event"; eventId: string } | { type: "presentation"; presentationId: string };

export type ResourceImportOptions = {
  kind: ImportResourceKind;
  owner: ImportOwner;
  /** nomes já existentes no dono — viram aviso na revisão (o servidor barra de novo de qualquer jeito) */
  existingNames?: string[];
  existingDisciplineNames?: string[];
};

type Preview =
  | { kind: "projects"; data: ProjectImportPreview }
  | { kind: "disciplines"; data: DisciplineImportPreview };

export type ImportFailure = { lines: number[]; name: string; reason: string };

export type ImportOutcome = { createdCount: number; failures: ImportFailure[]; createdDisciplines: string[] };

const errorMessage = (err: unknown, fallback: string) => (err instanceof Error && err.message ? err.message : fallback);

export function useResourceImport({ kind, owner, existingNames = [], existingDisciplineNames = [] }: ResourceImportOptions) {
  const template = IMPORT_TEMPLATES[kind];
  const [fileName, setFileName] = useState<string | null>(null);
  const [file, setFile] = useState<ParsedImportFile | null>(null);
  const [preview, setPreview] = useState<Preview | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isReading, setIsReading] = useState(false);
  // Fica após um erro de leitura para o card do arquivo mostrar o que falhou
  const [pickedFile, setPickedFile] = useState<{ name: string; size: number } | null>(null);
  const [readProgress, setReadProgress] = useState(0);
  const [outcome, setOutcome] = useState<ImportOutcome | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const eventDisciplines = useCreateManyEventDisciplines();
  const presentationDisciplines = useCreatePresentationDisciplines();
  const eventProjects = useImportEventProjects();
  const presentationProjects = useImportPresentationProjects();
  const isSubmitting = [eventDisciplines, presentationDisciplines, eventProjects, presentationProjects].some((m) => m.isPending);

  const reset = () => {
    setFileName(null);
    setFile(null);
    setPreview(null);
    setFileError(null);
    setOutcome(null);
    setSubmitError(null);
    setPickedFile(null);
    setReadProgress(0);
  };

  const loadFile = async (picked: File) => {
    reset();
    setIsReading(true);
    setFileName(picked.name);
    setPickedFile({ name: picked.name, size: picked.size });
    // leitura dos bytes vai até 90%; o resto é a análise das linhas
    const onProgress = (percent: number) => setReadProgress(Math.round(percent * 0.9));
    try {
      if (kind === "projects") {
        const parsed = await readCsvFile(picked, PROJECT_IMPORT_COLUMNS, onProgress);
        setFile(parsed);
        setPreview({
          kind,
          data: prepareProjectImport(parsed.records, {
            target: owner.type,
            existingProjectNames: existingNames,
            existingDisciplineNames,
          }),
        });
      } else {
        const parsed = await readCsvFile(picked, DISCIPLINE_IMPORT_COLUMNS, onProgress);
        setFile(parsed);
        setPreview({ kind, data: prepareDisciplineImport(parsed.records, existingNames) });
      }
      setReadProgress(100);
    } catch (err) {
      setFileName(null);
      setFileError(err instanceof CsvImportError ? err.message : "Não foi possível ler o arquivo.");
    } finally {
      setIsReading(false);
    }
  };

  const readyCount = !preview ? 0 : preview.kind === "projects" ? preview.data.projects.length : preview.data.items.length;

  // problemas da leitura + o que o servidor recusou ao importar
  const issues = useMemo<ImportIssue[]>(() => {
    const base = preview?.data.issues ?? [];
    const server = (outcome?.failures ?? []).flatMap((f) =>
      f.lines.map((line) => ({ line, level: "error" as const, message: f.reason })),
    );
    return [...base, ...server].sort((a, b) => a.line - b.line);
  }, [preview, outcome]);

  const errorLineCount = useMemo(() => new Set(issues.filter((i) => i.level === "error").map((i) => i.line)).size, [issues]);

  const submit = async () => {
    if (!preview || readyCount === 0) return;
    setSubmitError(null);
    try {
      if (preview.kind === "disciplines") {
        const items = preview.data.items;
        const payload = items.map((i) => i.payload);
        const response =
          owner.type === "event"
            ? await eventDisciplines.mutateAsync({ eventId: owner.eventId, items: payload })
            : await presentationDisciplines.mutateAsync({ presentationId: owner.presentationId, items: payload });
        const lineByKey = new Map(items.map((i) => [nameKey(i.payload.name), i.line]));
        const { created = [], failed = [] } = response.data ?? {};
        setOutcome({
          createdCount: created.length,
          createdDisciplines: [],
          failures: failed.map((f) => ({
            lines: [lineByKey.get(nameKey(f.name))].filter((l): l is number => l !== undefined),
            name: f.name,
            reason: f.reason,
          })),
        });
      } else {
        const projects = preview.data.projects;
        const items = projects.map((p) => p.payload);
        const response =
          owner.type === "event"
            ? await eventProjects.mutateAsync({ eventId: owner.eventId, items })
            : await presentationProjects.mutateAsync({ presentationId: owner.presentationId, items });
        const { created = [], skipped = [], createdDisciplines = [] } = response.data ?? {};
        setOutcome({
          createdCount: created.length,
          createdDisciplines,
          failures: skipped.map((s) => ({ lines: projects[s.index]?.lines ?? [], name: s.name, reason: s.reason })),
        });
      }
    } catch (err) {
      setSubmitError(errorMessage(err, "Não foi possível importar. Tente de novo."));
    }
  };

  const baseName = (fileName ?? template.filename).replace(/\.csv$/i, "");

  const downloadRejected = () => {
    if (!file) return;
    triggerDownload(buildRejectedRowsCsv(file.headers, file.records, issues), `${baseName}-linhas-com-erro.csv`);
  };

  const downloadTemplate = () => {
    triggerDownload(buildCsv([template.columns.map((c) => c.label), ...template.examples]), template.filename);
  };

  return {
    template,
    step: outcome ? ("done" as const) : preview ? ("review" as const) : ("file" as const),
    fileName,
    fileWarnings: file?.fileWarnings ?? [],
    fileError,
    isReading,
    pickedFile,
    readProgress,
    preview,
    issues,
    readyCount,
    errorLineCount,
    outcome,
    submitError,
    isSubmitting,
    loadFile,
    submit,
    reset,
    downloadRejected,
    downloadTemplate,
  };
}
