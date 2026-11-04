import type { IconType } from "react-icons";
import type {
  GroupByType,
  ReportAppearance,
  ReportFormatType,
  ReportType,
} from "@/features/reports/types/report.types";

// Ponto de partida do painel/página de geração: tipo + formato + peças (+ agrupar/aparência) já escolhidos.
// Vem de um template salvo (`templateId` presente — o servidor conta o uso ao gerar) ou de um dos modelos
// prontos do app (BUILTIN_REPORT_PRESETS, sem `templateId`). Os ids das peças precisam existir no catálogo do tipo.
export interface ReportPreset {
  id: string;
  title: string;
  description?: string;
  type: ReportType;
  format: ReportFormatType;
  // Ausente = todas as peças; `[]` = só o conteúdo mandatório.
  blocks?: string[];
  topN?: number;
  groupBy?: GroupByType;
  appearance?: ReportAppearance | null;
  templateId?: string;
  icon?: IconType;
}
