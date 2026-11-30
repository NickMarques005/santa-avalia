import { LuFolderOpen, LuLogOut, LuRotateCcw } from "react-icons/lu";

// Ações do header: apenas utilitárias.
export type EventEditHeaderMoreActionValue =
  | "reopen"
  | "duplicate"
  | "visualize"
  | "share"
  | "leave_event";

export const EVENT_EDIT_HEADER_MORE_ACTIONS = [
  {
    value: "reopen" as EventEditHeaderMoreActionValue,
    label: "Retirar cancelamento",
    icon: LuRotateCcw,
    hasBottomDivider: true,
  },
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
  // Evento cancelado (não arquivado) + canPublish — mesma regra da Próxima ação.
  canReopen?: boolean;
}

// "Duplicar evento" exige canDuplicate (organizador ou canEditEvent —
// mesma regra do card em EditEventManagementPage). "Sair do evento" não
// depende de nenhuma permissão de gestão — qualquer membro pode sair.
// "Exportar dados" saiu: era um stub sem ação (ver PLANO_CONFIGURACOES_EVENTO).
export function getEventEditHeaderMoreActions({
  canDuplicate,
  canReopen = false,
}: EventEditHeaderMoreActionsPermissions) {
  return EVENT_EDIT_HEADER_MORE_ACTIONS.filter(({ value }) => {
    if (value === "reopen") return canReopen;
    if (value === "duplicate") return canDuplicate;
    return true;
  });
}
