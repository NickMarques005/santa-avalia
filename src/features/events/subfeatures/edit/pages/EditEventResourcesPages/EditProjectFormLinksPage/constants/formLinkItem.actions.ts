import { LuEye, LuExternalLink, LuFolderOpen, LuTrash2 } from "react-icons/lu";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export type FormLinkRowActionType = "view" | "view-form" | "open-builder" | "remove";

export interface FormLinkItemActionHandlers {
  onViewDetails?: (item: SessionFormAssignmentItem) => void;
  onOpenForm?: (item: SessionFormAssignmentItem) => void;
  onOpenBuilder?: (item: SessionFormAssignmentItem) => void;
  onRemove?: (item: SessionFormAssignmentItem) => void;
}

// Mesmas ações de ProjectFormAssignmentCard (view/view-form/open-builder/
// remove), só que como constants reutilizáveis pra tabela (FormLinksTableColumns) —
// o card mantém sua própria lista inline (usada também por ProjectFormsSection,
// fora do escopo desta página).
export function getFormLinkItemActions(
  _item: SessionFormAssignmentItem,
  canManageResources: boolean,
): ActionDropdownOption<FormLinkRowActionType>[] {
  return [
    { value: "view", label: "Ver vinculação", icon: LuEye },
    {
      value: "view-form",
      label: "Ver Formulário",
      icon: LuFolderOpen,
      hasBottomDivider: !canManageResources,
    },
    ...(canManageResources
      ? ([
          {
            value: "open-builder",
            label: "Abrir no Construtor",
            icon: LuExternalLink,
            hasBottomDivider: true,
          },
        ] as ActionDropdownOption<FormLinkRowActionType>[])
      : []),
    { value: "remove", label: "Remover vinculação", icon: LuTrash2, variant: "danger" },
  ];
}

export function handleFormLinkItemAction(
  value: FormLinkRowActionType,
  item: SessionFormAssignmentItem,
  handlers?: FormLinkItemActionHandlers,
) {
  if (value === "view") handlers?.onViewDetails?.(item);
  else if (value === "view-form") handlers?.onOpenForm?.(item);
  else if (value === "open-builder") handlers?.onOpenBuilder?.(item);
  else if (value === "remove") handlers?.onRemove?.(item);
}
