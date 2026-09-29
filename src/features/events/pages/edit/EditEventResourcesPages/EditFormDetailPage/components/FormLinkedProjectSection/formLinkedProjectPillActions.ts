import { LuUnlink, LuLink } from "react-icons/lu";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

export type FormLinkedProjectActionValue = "linkOtherForms" | "unlink";

interface BuildFormLinkedProjectActionsParams {
  onLinkOtherForms?: () => void;
  onUnlink?: () => void;
}

// Ações do ActionDropdown de ProjectPillCard quando usado em "Projetos
// Vinculados" de um formulário — só aparece o que o caller de fato oferece.
export function buildFormLinkedProjectActions({
  onLinkOtherForms,
  onUnlink,
}: BuildFormLinkedProjectActionsParams): ActionDropdownOption<FormLinkedProjectActionValue>[] {
  const actions: ActionDropdownOption<FormLinkedProjectActionValue>[] = [];

  if (onLinkOtherForms) {
    actions.push({
      label: "Vincular outros formulários",
      value: "linkOtherForms",
      icon: LuLink,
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
