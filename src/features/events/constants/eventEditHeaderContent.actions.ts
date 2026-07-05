import { LuFolderOpen, LuFilePenLine } from "react-icons/lu";

// Ações do header: apenas utilitárias.
export type EventEditHeaderMoreActionValue = "duplicate" | "export" | "visualize" | "share";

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
  },
];
