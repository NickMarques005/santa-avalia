import { LuFolderOpen, LuLogOut } from "react-icons/lu";

// Ações do header: apenas utilitárias.
export type EventEditHeaderMoreActionValue =
  | "duplicate"
  | "visualize"
  | "share"
  | "leave_event";

export const EVENT_EDIT_HEADER_MORE_ACTIONS = [
  {
    value: "duplicate" as EventEditHeaderMoreActionValue,
    label: "Duplicar evento",
    icon: LuFolderOpen,
    hasBottomDivider: true,
  },
  {
    value: "leave_event" as EventEditHeaderMoreActionValue,
    label: "Sair do Evento",
    icon: LuLogOut,
    variant: "danger" as const,
  },
];

interface EventEditHeaderMoreActionsPermissions {
  canDuplicate: boolean;
}

// "Duplicar evento" exige canDuplicate (organizador ou canEditEvent —
// mesma regra do card em EditEventManagementPage). "Sair do evento" não
// depende de nenhuma permissão de gestão — qualquer membro pode sair.
// "Exportar dados" saiu: era um stub sem ação (ver PLANO_CONFIGURACOES_EVENTO).
export function getEventEditHeaderMoreActions({
  canDuplicate,
}: EventEditHeaderMoreActionsPermissions) {
  return EVENT_EDIT_HEADER_MORE_ACTIONS.filter(({ value }) => {
    if (value === "duplicate") return canDuplicate;
    return true;
  });
}
