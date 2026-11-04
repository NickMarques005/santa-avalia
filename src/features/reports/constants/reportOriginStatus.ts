import { EVALUATION_RESOURCE_STATUS } from "@/features/evaluations/constants/evaluationResourceStatus.config";
import type { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";
import type { ProjectStatus } from "@/features/projects/types/project.types";
import type { ResourceStatusEntry } from "@/shared/constants/component/resource-status-tone.config";

// Status da origem escolhida no passo 2 do relatório: o badge aparece na opção do dropdown e o aviso
// (quando existe) na seção do passo — gerar relatório de algo sem avaliação concluída sai sem nota.
export interface ReportOriginStatusInfo {
  badge: ResourceStatusEntry;
  warning?: string;
}

const EVALUATION_WARNING: Partial<Record<EvaluationStatus, string>> = {
  scheduled: "Esta avaliação ainda não aconteceu (está agendada). O relatório sairá sem nota nem respostas.",
  available: "Esta avaliação ainda não foi iniciada. O relatório sairá sem nota nem respostas.",
  overdue: "Esta avaliação está atrasada e ainda não foi iniciada. O relatório sairá sem nota nem respostas.",
  in_progress:
    "Esta avaliação está incompleta: o avaliador começou, mas ainda não a concluiu. O relatório mostrará só o que já foi preenchido, sem nota final.",
  not_evaluated: "Esta avaliação está como não avaliada: não foi realizada. O relatório sairá sem nota nem respostas.",
  no_show: "O grupo não compareceu a esta avaliação. O relatório sairá sem nota nem respostas.",
};

export const getEvaluationOriginStatus = (status: string): ReportOriginStatusInfo | undefined => {
  const badge = EVALUATION_RESOURCE_STATUS[status as EvaluationStatus];
  if (!badge) return undefined;
  return { badge, warning: EVALUATION_WARNING[status as EvaluationStatus] };
};

const PROJECT_BADGE: Record<ProjectStatus, ResourceStatusEntry> = {
  scheduled: { label: "Agendado", tone: "info" },
  in_progress: { label: "Em avaliação", tone: "info" },
  evaluated: { label: "Avaliado", tone: "success" },
  incomplete: { label: "Incompleto", tone: "warning" },
  not_evaluated: { label: "Não avaliado", tone: "danger" },
};

const PROJECT_WARNING: Partial<Record<ProjectStatus, string>> = {
  scheduled: "Este projeto ainda não começou a ser avaliado. O relatório sairá sem notas.",
  in_progress: "Este projeto ainda está sendo avaliado. O relatório pode sair parcial, com notas só das avaliações já concluídas.",
  incomplete:
    "Este projeto está incompleto: só parte das avaliações esperadas foi concluída. A nota do relatório considera apenas as concluídas.",
  not_evaluated: "Este projeto não foi avaliado: nenhuma avaliação foi concluída. O relatório sairá sem notas.",
};

export const getProjectOriginStatus = (status?: ProjectStatus): ReportOriginStatusInfo | undefined =>
  status ? { badge: PROJECT_BADGE[status], warning: PROJECT_WARNING[status] } : undefined;
