import type { EventReportAppearance, ReportContext } from "@/features/reports/types/report.types";

// A origem do relatório (um evento ou uma apresentação) já com as regras resolvidas — o painel de geração e a página
// /criar só leem daqui, sem perguntar o contexto. Monte com `eventReportOrigin` / `presentationReportOrigin`.
export interface ReportOriginSource {
  context: ReportContext;
  id: string;
  name: string;
  // Geração manual liberada agora (evento encerrado / apresentação encerrada).
  canGenerate: boolean;
  // Por que ainda não dá pra gerar (null quando `canGenerate`).
  generateBlockedReason: string | null;
  // Agendar "ao encerrar" — só evento ainda não terminado.
  canSchedule: boolean;
  // Aparência padrão da origem (só o evento tem; a apresentação usa a global).
  defaultAppearance?: EventReportAppearance;
}
