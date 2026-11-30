import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";
import { AttentionMessage } from "@/shared/types/ui/attentionMessage.types";

// Único sinal de atenção calculável sem N+1 (useListEventFormAssignments já
// traz gradedEvaluators por linha, ver FormLinksTableColumns). Restrito sem
// avaliador não devia existir de verdade — useEditFormAssignmentBehavior
// bloqueia isso no save — mas ainda pode surgir de um avaliador removido do
// evento depois; severidade "danger" reflete esse estado inconsistente e
// real (ninguém pode avaliar esse vínculo). Aberto sem avaliador designado é
// um estado válido e esperado (qualquer avaliador do evento pode criar uma
// avaliação ad-hoc a qualquer momento) — não é "atenção" nenhuma, então não
// gera mensagem.
export function computeFormLinkAttentionMessages(
  item: Pick<SessionFormAssignmentItem, "accessMode" | "gradedEvaluators">,
): AttentionMessage[] {
  const messages: AttentionMessage[] = [];

  if (item.accessMode === "restricted" && item.gradedEvaluators.length === 0) {
    messages.push({
      value: "no-evaluators",
      message: "Vínculo restrito sem nenhum avaliador designado — ninguém pode avaliar.",
    });
  }

  return messages;
}

export function getFormLinkAttentionSeverity(
  item: Pick<SessionFormAssignmentItem, "accessMode">,
): "danger" | "warning" {
  return item.accessMode === "restricted" ? "danger" : "warning";
}

export default computeFormLinkAttentionMessages;
