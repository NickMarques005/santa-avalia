import { EditProjectItem } from "@/features/events/types/edit/project/edit-project.types";
import { AttentionMessage } from "@/shared/types/ui/attentionMessage.types";

// Único sinal calculável client-side sem N+1 queries por projeto (ver
// useProjectAttentionItems) — reaproveitado aqui pra anotar cada item da
// listagem principal (ícone da tabela/grid) e pro filtro "Em atenção" do
// sidebar, sem duplicar a regra em dois lugares.
export function computeProjectAttentionMessages(
  project: Pick<EditProjectItem, "isPublished" | "formIds">,
): AttentionMessage[] {
  const messages: AttentionMessage[] = [];

  if (!project.isPublished && !project.formIds?.length) {
    messages.push({
      value: "no-form",
      message: "Projeto sem nenhum formulário vinculado.",
    });
  }

  return messages;
}

export default computeProjectAttentionMessages;
