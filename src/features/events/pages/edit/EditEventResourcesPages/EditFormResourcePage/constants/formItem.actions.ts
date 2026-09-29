import {
  LuFolderOpen,
  LuPencil,
  LuCopy,
  LuArchive,
  LuTrash2,
  LuEye,
  LuRotateCcw,
} from "react-icons/lu";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";

export type FormRowActionType =
  | "open"
  | "edit"
  | "duplicate"
  | "publish"
  | "archive"
  | "restore"
  | "delete";

export interface FormItemActionHandlers {
  onOpenForm?: (form: EditFormItem) => void;
  onEditForm?: (form: EditFormItem) => void;
  onDuplicateForm?: (form: EditFormItem) => void;
  onPublishForm?: (form: EditFormItem) => void;
  onArchiveForm?: (form: EditFormItem) => void;
  onRestoreForm?: (form: EditFormItem) => void;
  onDeleteForm?: (form: EditFormItem) => void;
}

// Editar/duplicar/publicar/arquivar/restaurar/excluir são ações de
// gerenciamento — só aparecem pra quem tem canManageResources; "Abrir" é
// leitura, disponível pra qualquer um com acesso à aba. Publicar/Arquivar/
// Restaurar são mutuamente exclusivos por status (mesma regra da página de
// detalhe — não existe endpoint de "despublicar" isolado).
export const getFormItemActions = (
  canManageResources: boolean,
  status?: EditFormItem["status"],
): ActionDropdownOption<FormRowActionType>[] => [
  { label: "Abrir", value: "open", icon: LuFolderOpen, hasBottomDivider: true },
  ...(canManageResources
    ? ([
        { label: "Editar informações", value: "edit", icon: LuPencil },
        { label: "Duplicar", value: "duplicate", icon: LuCopy, hasBottomDivider: true },
        ...(status === "draft"
          ? [{ label: "Publicar", value: "publish", icon: LuEye, hasBottomDivider: true }]
          : []),
        ...(status === "published"
          ? [{ label: "Arquivar", value: "archive", icon: LuArchive, hasBottomDivider: true }]
          : []),
        ...(status === "archived"
          ? [
              {
                label: "Restaurar para rascunho",
                value: "restore",
                icon: LuRotateCcw,
                hasBottomDivider: true,
              },
            ]
          : []),
        { label: "Excluir", value: "delete", icon: LuTrash2, variant: "danger" },
      ] as ActionDropdownOption<FormRowActionType>[])
    : []),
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
    case "publish":
      handlers?.onPublishForm?.(form);
      break;
    case "archive":
      handlers?.onArchiveForm?.(form);
      break;
    case "restore":
      handlers?.onRestoreForm?.(form);
      break;
    case "delete":
      handlers?.onDeleteForm?.(form);
      break;
  }
};
