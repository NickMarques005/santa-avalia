import { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import { AttentionMessage } from "@/shared/types/ui/attentionMessage.types";

// Motivos de "Em atenção" vêm do backend (getFormAttentionReasons) — aqui só viram AttentionMessage pro
// ícone da tabela/grid.
export const computeFormAttentionMessages = (
  form: Pick<EditFormItem, "attentionReasons">,
): AttentionMessage[] =>
  (form.attentionReasons ?? []).map((r) => ({ value: r.code, message: r.message }));

export default computeFormAttentionMessages;
