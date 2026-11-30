import { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import { AttentionMessage } from "@/shared/types/ui/attentionMessage.types";

// Motivos de "Em atenção" vêm do backend (getProjectAttentionReasons) — aqui só viram AttentionMessage
// pro ícone da tabela/grid.
export const computeProjectAttentionMessages = (
  project: Pick<EditProjectItem, "attentionReasons">,
): AttentionMessage[] =>
  (project.attentionReasons ?? []).map((r) => ({ value: r.code, message: r.message }));

export default computeProjectAttentionMessages;
