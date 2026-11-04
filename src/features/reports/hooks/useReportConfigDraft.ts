import { useCallback, useMemo, useState } from "react";
import { REPORT_BLOCK_CATALOG } from "@/features/reports/constants/reportBlockCatalog";
import type {
  GroupByType,
  ReportAppearance,
  ReportBlockDefinition,
  ReportFormatType,
  ReportGenerateRequest,
  ReportType,
} from "@/features/reports/types/report.types";

const TOP_N_BLOCK_ID = "top_n_highlight";
const HEX_COLOR_REGEX = /^#[0-9a-fA-F]{6}$/;

// Só event/comparative têm ranking de vários projetos (o backend recusa groupBy nos outros — D7.6).
const GROUPABLE_TYPES: ReportType[] = ["event", "comparative"];

export const canGroupReportBy = (type: ReportType) => GROUPABLE_TYPES.includes(type);

const getAllBlockIds = (type: ReportType) => REPORT_BLOCK_CATALOG[type].map((block) => block.id);

const getTopNParam = () => REPORT_BLOCK_CATALOG.comparative.find((block) => block.id === TOP_N_BLOCK_ID)?.param;

// Pedaço da configuração que independe de evento/origem — o que um template guarda e o que o
// painel de geração pré-carrega.
export type ReportConfig = Pick<
  ReportGenerateRequest,
  "type" | "format" | "blocks" | "blockParams" | "groupBy" | "appearance"
>;

export interface ReportConfigInitial {
  type?: ReportType;
  format?: ReportFormatType;
  // Ausente = todas as peças; `[]` = só o conteúdo mandatório.
  blocks?: string[];
  topN?: number;
  groupBy?: GroupByType;
  appearance?: ReportAppearance | null;
}

export interface UseReportConfigDraftParams {
  initial?: ReportConfigInitial;
  // Trava o tipo (geração restrita do avaliador só faz `evaluation`).
  lockedType?: ReportType;
}

// Estado da configuração do relatório (tipo, formato, peças, agrupar, aparência), sem nada de
// evento. É a base do painel de geração (`useGenerateReportForm`) e do painel de templates.
export function useReportConfigDraft({ initial = {}, lockedType }: UseReportConfigDraftParams = {}) {
  const startType = lockedType ?? initial.type ?? "evaluation";

  const [type, setTypeState] = useState<ReportType>(startType);
  const [format, setFormat] = useState<ReportFormatType>(initial.format ?? "pdf");
  // Peças vêm todas ligadas por padrão (RDN §2: opt-out).
  const [selectedBlocks, setSelectedBlocks] = useState<string[]>(() => initial.blocks ?? getAllBlockIds(startType));
  const [topN, setTopNState] = useState<number>(() => initial.topN ?? getTopNParam()?.default ?? 5);
  const [groupBy, setGroupByState] = useState<GroupByType>(initial.groupBy ?? null);
  // Só o que o usuário sobrescreveu — o resto herda do evento (RDN §7).
  const [appearanceOverride, setAppearanceOverride] = useState<ReportAppearance>(initial.appearance ?? {});

  const blocks = REPORT_BLOCK_CATALOG[type];
  const canGroupBy = canGroupReportBy(type);
  const effectiveGroupBy: GroupByType = canGroupBy ? groupBy : null;

  // Blocos de gráfico não existem em CSV (RDN §2/§3) — ficam desabilitados.
  const isBlockDisabled = useCallback((block: ReportBlockDefinition) => format === "csv" && block.chart, [format]);

  const availableBlocks = useMemo(() => blocks.filter((block) => !isBlockDisabled(block)), [blocks, isBlockDisabled]);

  // Ordem sempre a do catálogo, nunca a de clique (RDN §2).
  const selectedBlockIds = useMemo(
    () => availableBlocks.filter((block) => selectedBlocks.includes(block.id)).map((block) => block.id),
    [availableBlocks, selectedBlocks],
  );

  const setType = useCallback(
    (next: ReportType) => {
      if (lockedType || next === type) return;
      setTypeState(next);
      setSelectedBlocks(getAllBlockIds(next));
      setGroupByState(null);
    },
    [lockedType, type],
  );

  const toggleBlock = useCallback((blockId: string) => {
    setSelectedBlocks((current) =>
      current.includes(blockId) ? current.filter((id) => id !== blockId) : [...current, blockId],
    );
  }, []);

  const areAllBlocksSelected = selectedBlockIds.length === availableBlocks.length;

  // Só mexe nas peças disponíveis (em CSV os gráficos ficam de fora) — a escolha delas é
  // preservada pra quando voltar a um formato com gráfico.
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
    if (Number.isNaN(value)) return;
    setTopNState(Math.min(param?.max ?? 20, Math.max(param?.min ?? 1, Math.round(value))));
  }, []);

  const setGroupBy = useCallback((next: GroupByType) => setGroupByState(next), []);

  const updateAppearance = useCallback((patch: ReportAppearance) => {
    setAppearanceOverride((current) => ({ ...current, ...patch }));
  }, []);

  const resetAppearance = useCallback(() => setAppearanceOverride({}), []);

  const hasAppearanceOverride = Boolean(
    appearanceOverride.primaryColor ||
      appearanceOverride.logoImageId ||
      appearanceOverride.showLogo === false ||
      appearanceOverride.tableTheme,
  );

  const isTopNActive = type === "comparative" && selectedBlockIds.includes(TOP_N_BLOCK_ID);

  const config = useMemo<ReportConfig>(() => {
    const appearance: ReportAppearance = {};
    if (appearanceOverride.primaryColor && HEX_COLOR_REGEX.test(appearanceOverride.primaryColor)) {
      appearance.primaryColor = appearanceOverride.primaryColor;
    }
    // `logoUrl` fica de fora: é só a URL de entrega (a prévia usa), o servidor a calcula a partir do asset.
    if (appearanceOverride.showLogo === false) appearance.showLogo = false;
    else if (appearanceOverride.logoImageId) appearance.logoImageId = appearanceOverride.logoImageId;
    // Só o XLSX tem tabela estilizada (CSV é texto puro; PDF/Word seguem a cor principal).
    if (format === "xlsx" && appearanceOverride.tableTheme) appearance.tableTheme = appearanceOverride.tableTheme;

    return {
      type,
      format,
      blocks: selectedBlockIds,
      ...(isTopNActive && { blockParams: { [TOP_N_BLOCK_ID]: topN } }),
      ...(effectiveGroupBy && { groupBy: effectiveGroupBy }),
      // CSV é dado bruto: aparência não se aplica (RDN §7).
      ...(format !== "csv" && Object.keys(appearance).length > 0 && { appearance }),
    };
  }, [type, format, selectedBlockIds, isTopNActive, topN, effectiveGroupBy, appearanceOverride]);

  return {
    type,
    setType,
    format,
    setFormat,
    blocks,
    isBlockDisabled,
    availableBlocks,
    selectedBlockIds,
    toggleBlock,
    toggleAllBlocks,
    areAllBlocksSelected,
    topN,
    setTopN,
    groupBy: effectiveGroupBy,
    setGroupBy,
    canGroupBy,
    appearanceOverride,
    hasAppearanceOverride,
    updateAppearance,
    resetAppearance,
    config,
  };
}

export type ReportConfigDraftApi = ReturnType<typeof useReportConfigDraft>;
