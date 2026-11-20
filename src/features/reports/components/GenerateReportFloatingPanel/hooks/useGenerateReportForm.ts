import { useCallback, useMemo, useState } from "react";
import { REPORT_TYPE_ORIGIN } from "@/features/reports/constants/reportTypeVisuals";
import { REPORT_CONTEXT_CONFIG } from "@/features/reports/constants/reportContext.constants";
import { useReportConfigDraft } from "@/features/reports/hooks/useReportConfigDraft";
import { useReportTypeDefinition } from "@/features/reports/services/useReportCatalog.api";
import type { ReportFilters, ReportGenerateRequest, ReportType } from "@/features/reports/types/report.types";
import type { ReportOriginSource } from "@/features/reports/types/reportOrigin.types";
import type { ReportPreset } from "@/features/reports/types/reportPreset.types";

export const REPORT_TITLE_MAX_LENGTH = 120;

export interface UseGenerateReportFormParams {
  // Evento ou apresentação de onde o relatório sai (regras já resolvidas).
  origin: ReportOriginSource;
  // Modelo aplicado (template salvo ou modelo pronto): pré-carrega tipo/formato/peças/agrupar/aparência.
  // Template salvo também manda `templateId` no request (o servidor conta o uso).
  preset?: ReportPreset;
  // RDN §5.1 — geração restrita do avaliador: só `evaluation`, sempre efêmera.
  restricted: boolean;
}

// Estado do formulário do painel de geração (RDN §8 passo 1: type, filters,
// format, blocks, appearance, persist). Fica num hook pra a prévia, o rodapé e
// o agendamento lerem exatamente a mesma configuração. A parte que não depende
// da origem (tipo/formato/peças/agrupar/aparência) vem de `useReportConfigDraft`,
// compartilhada com o painel de templates.
export function useGenerateReportForm({ origin: source, preset: requestedPreset, restricted }: UseGenerateReportFormParams) {
  const { defaultAppearance } = source;
  // Modelo de outro contexto (ex.: template de apresentação aberto num evento) não se aplica: começa do zero.
  const preset = requestedPreset && (requestedPreset.context ?? "event") === source.context ? requestedPreset : undefined;
  const draft = useReportConfigDraft({
    context: source.context,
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
  // Mesmo título padrão do backend (catálogo) — só de placeholder.
  const titleLabel = useReportTypeDefinition(source.context, type)?.titleLabel;
  const defaultTitle = titleLabel ? `Relatório de ${titleLabel} — ${source.name}` : source.name;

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
    const filters: ReportFilters = { [REPORT_CONTEXT_CONFIG[source.context].originKey]: source.id };
    if (origin.kind === "evaluation") filters.evaluationId = originId;
    if (origin.kind === "project") filters.projectId = originId;
    if (origin.kind === "discipline" && originId) filters.disciplineId = originId;

    return { ...draft.config, filters };
  }, [source.context, source.id, origin.kind, originId, draft.config]);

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
    if (draft.isCatalogLoading) return "Carregando as opções do relatório…";
    if (origin.required && !originId) {
      return type === "evaluation" ? "Selecione a avaliação de origem." : "Selecione o projeto de origem.";
    }
    return null;
  }, [draft.isCatalogLoading, origin.required, originId, type]);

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
