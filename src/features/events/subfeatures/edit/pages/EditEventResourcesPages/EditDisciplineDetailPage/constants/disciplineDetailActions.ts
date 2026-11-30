import { LuCopy, LuFolderPlus, LuUnlink } from "react-icons/lu";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

// Ações específicas da disciplina, além de Editar/Excluir (que ficam como
// botões diretos na row de controles) — dropdown "Mais ações" da página de
// detalhe. Arquivar não existe pra Disciplinas (não faz sentido no domínio).
export type DisciplineDetailActionValue =
  | "duplicate"
  | "attachToProject"
  | "unlinkAllProjects";

export function getDisciplineDetailActions(
  hasLinkedProjects: boolean,
): ActionDropdownOption<DisciplineDetailActionValue>[] {
  return [
    { label: "Duplicar", value: "duplicate", icon: LuCopy, hasBottomDivider: true },
    { label: "Anexar a projetos", value: "attachToProject", icon: LuFolderPlus },
    {
      label: "Desvincular todos os projetos",
      value: "unlinkAllProjects",
      icon: LuUnlink,
      variant: "danger",
      disabled: !hasLinkedProjects,
    },
  ];
}
