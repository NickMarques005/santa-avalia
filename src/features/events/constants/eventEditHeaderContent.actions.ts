import { LuFolderOpen, LuFilePenLine, LuLogOut } from "react-icons/lu";

// Ações do header: apenas utilitárias.
export type EventEditHeaderMoreActionValue =
  | "duplicate"
  | "export"
  | "visualize"
  | "share"
  | "leave_event";

export const EVENT_EDIT_HEADER_MORE_ACTIONS = [
  {
    value: "duplicate" as EventEditHeaderMoreActionValue,
    label: "Duplicar evento",
    icon: LuFolderOpen,
  },
  {
    value: "export" as EventEditHeaderMoreActionValue,
    label: "Exportar dados",
    icon: LuFilePenLine,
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
  canExportData: boolean;
}

// "Duplicar evento" exige canDuplicate (organizador ou canEditEvent —
// mesma regra do card em EditEventManagementPage). "Exportar dados" exige
// canDuplicate OU canExportData: colaboradores com acesso de edição sempre
// podem exportar, mas um papel com canExportData específico (sem as demais
// permissões de colaborador) também pode. "Sair do evento" não depende de
// nenhuma permissão de gestão — qualquer membro pode sair.
export function getEventEditHeaderMoreActions({
  canDuplicate,
  canExportData,
}: EventEditHeaderMoreActionsPermissions) {
  return EVENT_EDIT_HEADER_MORE_ACTIONS.filter(({ value }) => {
    if (value === "duplicate") return canDuplicate;
    if (value === "export") return canDuplicate || canExportData;
    return true;
  });
}
