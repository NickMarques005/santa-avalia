import {
  LuFolderOpen,
  LuPencil,
  LuCopy,
  LuArchive,
  LuTrash2,
} from "react-icons/lu";
import { EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";

export interface FormItemActionHandlers {
  onOpenForm?: (form: EditFormItem) => void;
  onEditForm?: (form: EditFormItem) => void;
  onDuplicateForm?: (form: EditFormItem) => void;
  onArchiveForm?: (form: EditFormItem) => void;
  onDeleteForm?: (form: EditFormItem) => void;
}

export const getFormItemActions = () => [
  { label: "Abrir", value: "open", icon: LuFolderOpen },
  { label: "Editar", value: "edit", icon: LuPencil },
  { label: "Duplicar", value: "duplicate", icon: LuCopy },
  { label: "Arquivar", value: "archive", icon: LuArchive },
  { label: "Excluir", value: "delete", icon: LuTrash2, danger: true },
];

export const handleFormItemAction = (
  value: string,
  form: EditFormItem,
  handlers?: FormItemActionHandlers,
) => {
  switch (value) {
    case "open":
      handlers?.onOpenForm?.(form);
      break;
    case "edit":
      handlers?.onEditForm?.(form);
      break;
    case "duplicate":
      handlers?.onDuplicateForm?.(form);
      break;
    case "archive":
      handlers?.onArchiveForm?.(form);
      break;
    case "delete":
      handlers?.onDeleteForm?.(form);
      break;
  }
};
