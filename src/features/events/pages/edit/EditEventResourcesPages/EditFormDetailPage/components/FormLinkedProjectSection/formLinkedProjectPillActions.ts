import { LuEye, LuUnlink, LuLink } from "react-icons/lu";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

export type FormLinkedProjectActionValue = "viewAssignment" | "linkOtherForms" | "unlink";

interface BuildFormLinkedProjectActionsParams {
  onViewAssignment?: () => void;
  onLinkOtherForms?: () => void;
  onUnlink?: () => void;
  // Projeto publicado não permite criar/remover vínculos (backend recusa): as duas ações ficam
  // desabilitadas e mostram este motivo. "Ver vinculação" segue liberada.
  changeBlockedReason?: string;
}

// Ações do ActionDropdown de ProjectPillCard quando usado em "Projetos
// Vinculados" de um formulário — só aparece o que o caller de fato oferece.
export function buildFormLinkedProjectActions({
  onViewAssignment,
  onLinkOtherForms,
  onUnlink,
  changeBlockedReason,
}: BuildFormLinkedProjectActionsParams): ActionDropdownOption<FormLinkedProjectActionValue>[] {
  const actions: ActionDropdownOption<FormLinkedProjectActionValue>[] = [];

  if (onViewAssignment) {
    actions.push({
      label: "Ver vinculação",
      value: "viewAssignment",
      icon: LuEye,
    });
  }

  if (onLinkOtherForms) {
    actions.push({
      label: "Vincular outros formulários",
      value: "linkOtherForms",
      icon: LuLink,
      hasBottomDivider: !!onUnlink,
      disabled: !!changeBlockedReason,
      description: changeBlockedReason,
    });
  }

  if (onUnlink) {
    actions.push({
      label: "Desvincular projeto",
      value: "unlink",
      icon: LuUnlink,
      variant: "danger",
      disabled: !!changeBlockedReason,
      description: changeBlockedReason,
    });
  }

  return actions;
}
