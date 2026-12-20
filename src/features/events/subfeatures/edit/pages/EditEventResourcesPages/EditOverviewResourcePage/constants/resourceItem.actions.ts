import {
  LuArrowUpRight,
  LuDownload,
  LuPencilLine,
  LuCopy,
  LuTrash2,
} from "react-icons/lu";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { ResourceOverviewItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

export type ResourceRowActionType =
  | "primary"
  | "secondary"
  | "edit"
  | "duplicate"
  | "delete";

export interface ResourceItemActionHandlers {
  onPrimaryAction?: (item: ResourceOverviewItem) => void;
  onSecondaryAction?: (item: ResourceOverviewItem) => void;
  onEdit?: (item: ResourceOverviewItem) => void;
  onDuplicate?: (item: ResourceOverviewItem) => void;
  onDelete?: (item: ResourceOverviewItem) => void;
}

// Editar/duplicar/excluir são ações de gerenciamento — só aparecem pra quem
// tem canManageResources (organizador ou role com a permissão) — formulários pedem canManageForms; a ação
// primary/secondary (abrir/ver) é leitura, disponível pra qualquer um com
// acesso à aba.
export function getResourceItemActions(
  row: ResourceOverviewItem,
  canManageResources?: boolean,
  canManageForms?: boolean,
): ActionDropdownOption<ResourceRowActionType>[] {
  const canManage = row.kind === "form" ? canManageForms : canManageResources;
  const actions: ActionDropdownOption<ResourceRowActionType>[] = [
    { label: row.primaryActionLabel, value: "primary", icon: LuArrowUpRight },
  ];

  if (row.secondaryActionLabel) {
    actions.push({
      label: row.secondaryActionLabel,
      value: "secondary",
      icon: LuDownload,
    });
  }

  if (canManage && row.manageable !== false) {
    actions[actions.length - 1] = {
      ...actions[actions.length - 1],
      hasBottomDivider: true,
    };

    actions.push(
      { label: "Editar", value: "edit", icon: LuPencilLine, variant: "default" },
      { label: "Duplicar", value: "duplicate", icon: LuCopy, variant: "default" },
      {
        label: "Excluir",
        value: "delete",
        icon: LuTrash2,
        variant: "danger",
        disabled: !!row.deleteBlockedReason,
        description: row.deleteBlockedReason,
      },
    );
  }

  return actions;
}

export function handleResourceItemAction(
  value: ResourceRowActionType,
  item: ResourceOverviewItem,
  handlers?: ResourceItemActionHandlers,
) {
  if (value === "primary") handlers?.onPrimaryAction?.(item);
  else if (value === "secondary") handlers?.onSecondaryAction?.(item);
  else if (value === "edit") handlers?.onEdit?.(item);
  else if (value === "duplicate") handlers?.onDuplicate?.(item);
  else if (value === "delete") handlers?.onDelete?.(item);
}
