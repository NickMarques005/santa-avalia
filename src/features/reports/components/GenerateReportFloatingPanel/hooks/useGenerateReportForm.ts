import { useCallback, useMemo, useState } from "react";
import { REPORT_BLOCK_CATALOG } from "@/features/reports/constants/reportBlockCatalog";
import { REPORT_TYPE_ORIGIN } from "@/features/reports/constants/reportTypeVisuals";
import type {
  ReportAppearance,
  ReportBlockDefinition,
  ReportFilters,
  ReportFormatType,
  ReportGenerateRequest,
  ReportType,
} from "@/features/reports/types/report.types";

const TOP_N_BLOCK_ID = "top_n_highlight";
const HEX_COLOR_REGEX = /^#[0-9a-fA-F]{6}$/;

const getAllBlockIds = (type: ReportType) =>
  REPORT_BLOCK_CATALOG[type].map((block) => block.id);

const getTopNParam = () =>
  REPORT_BLOCK_CATALOG.comparative.find((block) => block.id === TOP_N_BLOCK_ID)
    ?.param;

export interface UseGenerateReportFormParams {
  eventId: string;
  initialType?: ReportType;
  // RDN §5.1 — geração restrita do avaliador: só `evaluation`, sempre efêmera.
  restricted: boolean;
  // EventSettings.reports.appearance — default do evento (RDN §7).
  defaultAppearance?: ReportAppearance;
}

// Estado do formulário do painel de geração (RDN §8 passo 1: type, filters,
// format, blocks, appearance, persist). Fica num hook pra a prévia, o rodapé e
// o agendamento lerem exatamente a mesma configuração.
export function useGenerateReportForm({
  eventId,
  initialType,
  restricted,
  defaultAppearance,
}: UseGenerateReportFormParams) {
  const [type, setTypeState] = useState<ReportType>(
    restricted ? "evaluation" : (initialType ?? "evaluation"),
  );
  const [originId, setOriginId] = useState<string | undefined>(undefined);
  const [format, setFormat] = useState<ReportFormatType>("pdf");
  // Peças vêm todas ligadas por padrão (RDN §2: opt-out).
  const [selectedBlocks, setSelectedBlocks] = useState<string[]>(() =>
    getAllBlockIds(restricted ? "evaluation" : (initialType ?? "evaluation")),
  );
  const [topN, setTopNState] = useState<number>(() => getTopNParam()?.default ?? 5);
  const [persistChoice, setPersistChoice] = useState(true);
  // Só o que o usuário sobrescreveu — o resto herda do evento (RDN §7).
  const [appearanceOverride, setAppearanceOverride] = useState<ReportAppearance>({});

  const persist = restricted ? false : persistChoice;
  const origin = REPORT_TYPE_ORIGIN[type];
  const blocks = REPORT_BLOCK_CATALOG[type];

  // Blocos de gráfico não existem em CSV (RDN §2/§3) — ficam desabilitados.
  const isBlockDisabled = useCallback(
    (block: ReportBlockDefinition) => format === "csv" && block.chart,
    [format],
  );

  const availableBlocks = useMemo(
    () => blocks.filter((block) => !isBlockDisabled(block)),
    [blocks, isBlockDisabled],
  );

  // Ordem sempre a do catálogo, nunca a de clique (RDN §2).
  const effectiveBlockIds = useMemo(
    () =>
      availableBlocks
        .filter((block) => selectedBlocks.includes(block.id))
        .map((block) => block.id),
    [availableBlocks, selectedBlocks],
  );

  const setType = useCallback(
    (next: ReportType) => {
      if (restricted || next === type) return;
      setTypeState(next);
      setOriginId(undefined);
      setSelectedBlocks(getAllBlockIds(next));
    },
    [restricted, type],
  );

  const toggleBlock = useCallback((blockId: string) => {
    setSelectedBlocks((current) =>
      current.includes(blockId)
        ? current.filter((id) => id !== blockId)
        : [...current, blockId],
    );
  }, []);

  const areAllBlocksSelected = effectiveBlockIds.length === availableBlocks.length;

  // Só mexe nas peças disponíveis (em CSV os gráficos ficam de fora) — a
  // escolha delas é preservada pra quando voltar a um formato com gráfico.
  const toggleAllBlocks = useCallback(() => {
    const availableIds = availableBlocks.map((block) => block.id);
    setSelectedBlocks((current) =>
      areAllBlocksSelected
        ? current.filter((id) => !availableIds.includes(id))
        : Array.from(new Set([...current, ...availableIds])),
    );
  }, [areAllBlocksSelected, availableBlocks]);

  const setTopN = useCallback((value: number) => {
    const param = getTopNParam();
    const min = param?.min ?? 1;
    const max = param?.max ?? 20;
    if (Number.isNaN(value)) return;
    setTopNState(Math.min(max, Math.max(min, Math.round(value))));
  }, []);

  const updateAppearance = useCallback((patch: ReportAppearance) => {
    setAppearanceOverride((current) => ({ ...current, ...patch }));
  }, []);

  const resetAppearance = useCallback(() => setAppearanceOverride({}), []);

  const resolvedAppearance = useMemo<ReportAppearance>(
    () => ({
      primaryColor: appearanceOverride.primaryColor ?? defaultAppearance?.primaryColor,
      logoUrl: appearanceOverride.logoUrl ?? defaultAppearance?.logoUrl,
    }),
    [appearanceOverride, defaultAppearance],
  );

  const hasAppearanceOverride = Boolean(
    appearanceOverride.primaryColor || appearanceOverride.logoUrl,
  );

  const isTopNActive = type === "comparative" && effectiveBlockIds.includes(TOP_N_BLOCK_ID);

  // Configuração pronta pra POST /reports/generate (menos `persist`) — também
  // é o `reportConfig` do agendamento (RDN §9).
  const reportConfig = useMemo<Omit<ReportGenerateRequest, "persist">>(() => {
    const filters: ReportFilters = { eventId };
    if (type === "evaluation") filters.evaluationId = originId;
    if (type === "project") filters.projectId = originId;
    if (type === "comparative" && originId) filters.disciplineId = originId;

    const appearance: ReportAppearance = {};
    if (appearanceOverride.primaryColor && HEX_COLOR_REGEX.test(appearanceOverride.primaryColor)) {
      appearance.primaryColor = appearanceOverride.primaryColor;
    }
    const logoUrl = appearanceOverride.logoUrl?.trim();
    if (logoUrl) appearance.logoUrl = logoUrl;

    return {
      type,
      format,
      filters,
      blocks: effectiveBlockIds,
      ...(isTopNActive && { blockParams: { [TOP_N_BLOCK_ID]: topN } }),
      // CSV é dado bruto: aparência não se aplica (RDN §7).
      ...(format !== "csv" && Object.keys(appearance).length > 0 && { appearance }),
    };
  }, [eventId, type, format, originId, effectiveBlockIds, isTopNActive, topN, appearanceOverride]);

  const request = useMemo<ReportGenerateRequest>(
    () => ({ ...reportConfig, persist }),
    [reportConfig, persist],
  );

  // ⚠️ O backend interpreta `blocks: []` como "todas as peças"
  // (reportBlockCatalog.service.ts), então "nenhuma peça opcional" não é
  // expressável hoje — exigir ao menos uma evita gerar um relatório completo
  // quando o usuário queria um enxuto. Ver TODO-reports-postevento-pendencias.md.
  const validationMessage = useMemo<string | null>(() => {
    if (origin.required && !originId) {
      return type === "evaluation"
        ? "Selecione a avaliação de origem."
        : "Selecione o projeto de origem.";
    }
    if (effectiveBlockIds.length === 0) {
      return "Selecione ao menos uma peça de conteúdo.";
    }
    return null;
  }, [origin.required, originId, type, effectiveBlockIds.length]);

  return {
    type,
    setType,
    origin,
    originId,
    setOriginId,
    format,
    setFormat,
    blocks,
    isBlockDisabled,
    availableBlocks,
    selectedBlockIds: effectiveBlockIds,
    toggleBlock,
    toggleAllBlocks,
    areAllBlocksSelected,
    topN,
    setTopN,
    persist,
    setPersist: setPersistChoice,
    appearanceOverride,
    resolvedAppearance,
    hasAppearanceOverride,
    updateAppearance,
    resetAppearance,
    reportConfig,
    request,
    validationMessage,
    isValid: validationMessage === null,
  };
}

export type GenerateReportFormApi = ReturnType<typeof useGenerateReportForm>;
