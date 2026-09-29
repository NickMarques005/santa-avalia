import { LuUnlink, LuLibrary } from "react-icons/lu";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

export type DisciplineLinkedProjectActionValue =
  | "unlink"
  | "attachToOtherDiscipline";

interface BuildDisciplineLinkedProjectActionsParams {
  onUnlink?: () => void;
  onAttachToOtherDiscipline?: () => void;
}

// Ações do ActionDropdown de ProjectPillCard quando usado em "Projetos
// Vinculados" de uma disciplina — só aparece o que o caller de fato oferece.
export function buildDisciplineLinkedProjectActions({
  onUnlink,
  onAttachToOtherDiscipline,
}: BuildDisciplineLinkedProjectActionsParams): ActionDropdownOption<DisciplineLinkedProjectActionValue>[] {
  const actions: ActionDropdownOption<DisciplineLinkedProjectActionValue>[] = [];

  if (onAttachToOtherDiscipline) {
    actions.push({
      label: "Anexar a outra disciplina",
      value: "attachToOtherDiscipline",
      icon: LuLibrary,
      hasBottomDivider: !!onUnlink,
    });
  }

  if (onUnlink) {
    actions.push({
      label: "Desvincular projeto",
      value: "unlink",
      icon: LuUnlink,
      variant: "danger",
    });
  }

  return actions;
}
