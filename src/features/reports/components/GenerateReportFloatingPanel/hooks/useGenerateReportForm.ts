import { useCallback, useMemo, useState } from "react";
import { REPORT_TYPE_ORIGIN } from "@/features/reports/constants/reportTypeVisuals";
import { useReportConfigDraft } from "@/features/reports/hooks/useReportConfigDraft";
import type {
  EventReportAppearance,
  ReportFilters,
  ReportGenerateRequest,
  ReportType,
} from "@/features/reports/types/report.types";
import type { ReportPreset } from "@/features/reports/types/reportPreset.types";

export const REPORT_TITLE_MAX_LENGTH = 120;

// Espelha o título padrão do backend (generateReport.service) — só pra mostrar de placeholder.
const TITLE_TYPE_LABEL: Record<ReportType, string> = {
  evaluation: "avaliação",
  project: "projeto",
  event: "evento",
  comparative: "comparativo",
};

export interface UseGenerateReportFormParams {
  eventId: string;
  eventName: string;
  // Modelo aplicado (template salvo ou modelo pronto): pré-carrega tipo/formato/peças/agrupar/aparência.
  // Template salvo também manda `templateId` no request (o servidor conta o uso).
  preset?: ReportPreset;
  // RDN §5.1 — geração restrita do avaliador: só `evaluation`, sempre efêmera.
  restricted: boolean;
  // EventSettings.reports.appearance — default do evento (RDN §7).
  defaultAppearance?: EventReportAppearance;
}

// Estado do formulário do painel de geração (RDN §8 passo 1: type, filters,
// format, blocks, appearance, persist). Fica num hook pra a prévia, o rodapé e
// o agendamento lerem exatamente a mesma configuração. A parte que não depende
// de evento (tipo/formato/peças/agrupar/aparência) vem de `useReportConfigDraft`,
// compartilhada com o painel de templates.
export function useGenerateReportForm({
  eventId,
  eventName,
  preset,
  restricted,
  defaultAppearance,
}: UseGenerateReportFormParams) {
  const draft = useReportConfigDraft({
    initial: preset && {
      type: preset.type,
      format: preset.format,
      blocks: preset.blocks,
      topN: preset.topN,
      groupBy: preset.groupBy,
      appearance: preset.appearance,
    },
    lockedType: restricted ? "evaluation" : undefined,
  });

  const [originId, setOriginId] = useState<string | undefined>(undefined);
  const [persistChoice, setPersistChoice] = useState(true);
  // Vazio = o backend usa o título padrão; nome repetido no evento ganha " (2)", " (3)"…
  const [title, setTitle] = useState("");

  const { type, setType: setDraftType } = draft;
  const persist = restricted ? false : persistChoice;
  const origin = REPORT_TYPE_ORIGIN[type];
  const defaultTitle = `Relatório de ${TITLE_TYPE_LABEL[type]} — ${eventName}`;

  // Trocar o tipo invalida a origem escolhida (era uma avaliação/projeto do tipo anterior).
  const setType = useCallback(
    (next: ReportType) => {
      if (next === type) return;
      setDraftType(next);
      setOriginId(undefined);
    },
    [type, setDraftType],
  );

  const resolvedAppearance = useMemo(() => {
    const override = draft.appearanceOverride;
    // Campo a campo, como o servidor: "sem logo" (da geração ou, na falta, do evento) vence; senão a própria > a do evento.
    const showLogo = override.showLogo ?? defaultAppearance?.showLogo ?? true;
    const logo = override.logoImageId ? override : defaultAppearance?.logoImageId ? defaultAppearance : null;
    return {
      // `||`: campo vazio no override volta ao default do evento.
      primaryColor: override.primaryColor || defaultAppearance?.primaryColor || undefined,
      showLogo,
      logoUrl: showLogo ? (logo?.logoUrl ?? undefined) : undefined,
      tableTheme: override.tableTheme,
    };
  }, [draft.appearanceOverride, defaultAppearance]);

  // Configuração pronta pra POST /reports/generate (menos `persist`) — também
  // é o `reportConfig` do agendamento (RDN §9).
  const reportConfig = useMemo<Omit<ReportGenerateRequest, "persist">>(() => {
    const filters: ReportFilters = { eventId };
    if (type === "evaluation") filters.evaluationId = originId;
    if (type === "project") filters.projectId = originId;
    if (type === "comparative" && originId) filters.disciplineId = originId;

    return { ...draft.config, filters };
  }, [eventId, type, originId, draft.config]);

  const request = useMemo<ReportGenerateRequest>(
    () => ({
      ...reportConfig,
      persist,
      ...(title.trim() && { title: title.trim() }),
      ...(preset?.templateId && { templateId: preset.templateId }),
    }),
    [reportConfig, persist, title, preset?.templateId],
  );

  // `blocks: []` = só o conteúdo mandatório (resumo, e no comparativo o ranking) — o backend
  // distingue `[]` de "todas" desde a Fase 7, então desmarcar todas as peças é um pedido válido.
  const validationMessage = useMemo<string | null>(() => {
    if (origin.required && !originId) {
      return type === "evaluation" ? "Selecione a avaliação de origem." : "Selecione o projeto de origem.";
    }
    return null;
  }, [origin.required, originId, type]);

  return {
    ...draft,
    setType,
    origin,
    originId,
    setOriginId,
    persist,
    setPersist: setPersistChoice,
    title,
    setTitle,
    defaultTitle,
    resolvedAppearance,
    reportConfig,
    request,
    validationMessage,
    isValid: validationMessage === null,
  };
}

export type GenerateReportFormApi = ReturnType<typeof useGenerateReportForm>;
