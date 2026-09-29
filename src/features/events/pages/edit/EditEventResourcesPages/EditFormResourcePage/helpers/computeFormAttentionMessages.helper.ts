import { EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";
import { AttentionMessage } from "@/shared/types/ui/attentionMessage.types";

// Único sinal calculável client-side nesta fase (ver useFormAttentionItems)
// — reaproveitado aqui pra anotar cada item da listagem principal (ícone da
// tabela/grid) e pro filtro "Em atenção" do sidebar, sem duplicar a regra.
export function computeFormAttentionMessages(
  form: Pick<EditFormItem, "status" | "sectionsCount" | "projects">,
): AttentionMessage[] {
  const messages: AttentionMessage[] = [];

  if (form.status === "published" && form.sectionsCount === 0) {
    messages.push({
      value: "no-sections",
      message: "Formulário publicado sem nenhuma seção.",
    });
  }

  if (!form.projects?.length && form.status !== "published") {
    messages.push({
      value: "no-project",
      message: "Formulário sem vínculo com nenhum projeto e ainda não publicado.",
    });
  }

  return messages;
}

export default computeFormAttentionMessages;
