import type { FormAssignment } from "@/features/form/types/form-assignment.types";
import type { FormStatus } from "@/features/form/types/form.types";

export interface ProjectPublishReadiness {
  canPublish: boolean;
  reason?: string;
}

// Só os campos que a checagem lê — FormAssignment (detalhe do projeto) e SessionFormAssignmentItem
// (listagem event-wide, usada pela lista de projetos) satisfazem o mesmo contrato.
export type ProjectPublishAssignment = Pick<
  FormAssignment,
  "formId" | "relativeWeight" | "accessMode" | "gradedEvaluators"
>;

// Replica client-side as 3 regras reais de publishProjectService no
// backend (ver RDN de Projetos seção 2) — só pra UX (tooltip/desabilitar
// botão), nunca fonte de verdade: o servidor valida de novo e o erro real
// sempre aparece via toast em caso de 4xx.
export function computeProjectPublishReadiness(
  assignments: ProjectPublishAssignment[],
  formStatusById: Map<string, FormStatus>,
): ProjectPublishReadiness {
  if (assignments.length === 0) {
    return { canPublish: false, reason: "Vincule ao menos um formulário para publicar." };
  }

  const hasUnpublishedForm = assignments.some(
    (a) => formStatusById.get(a.formId) !== "published",
  );
  if (hasUnpublishedForm) {
    return {
      canPublish: false,
      reason: "Todos os formulários vinculados precisam estar publicados.",
    };
  }

  const withWeight = assignments.filter((a) => a.relativeWeight != null);
  if (withWeight.length > 0) {
    const sum = withWeight.reduce((acc, a) => acc + (a.relativeWeight ?? 0), 0);
    if (Math.abs(sum - 100) > 0.001) {
      return {
        canPublish: false,
        reason: `A soma dos pesos relativos definidos precisa ser 100 (atual: ${sum}).`,
      };
    }
  }

  // Defesa client-side: o painel de edição já bloqueia salvar um vínculo
  // restrito sem avaliador (useEditFormAssignmentBehavior), mas dados
  // criados antes desse gate (ou por outro caminho) podem ter chegado aqui
  // sem nenhum avaliador — restrito sem avaliador = ninguém pode avaliar.
  const hasRestrictedWithoutEvaluators = assignments.some(
    (a) => a.accessMode === "restricted" && a.gradedEvaluators.length === 0,
  );
  if (hasRestrictedWithoutEvaluators) {
    return {
      canPublish: false,
      reason: "Há vínculo restrito sem nenhum avaliador designado.",
    };
  }

  return { canPublish: true };
}

export default computeProjectPublishReadiness;
