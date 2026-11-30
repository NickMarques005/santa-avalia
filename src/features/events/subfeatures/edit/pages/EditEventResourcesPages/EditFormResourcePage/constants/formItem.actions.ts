import {
  LuExternalLink,
  LuFileText,
  LuPencil,
  LuCopy,
  LuArchive,
  LuTrash2,
  LuEye,
  LuArchiveRestore,
} from "react-icons/lu";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import { computeFormPublishReadiness } from "@/features/form/helpers/computeFormPublishReadiness.helper";
import { getFormLockReason } from "@/features/events/helpers/resourceLockReasons.helper";

export type FormRowActionType =
  | "open"
  | "open-builder"
  | "edit"
  | "duplicate"
  | "publish"
  | "archive"
  | "restore"
  | "delete";

export interface FormItemActionHandlers {
  onOpenForm?: (form: EditFormItem) => void;
  onOpenFormBuilder?: (form: EditFormItem) => void;
  onEditForm?: (form: EditFormItem) => void;
  onDuplicateForm?: (form: EditFormItem) => void;
  onPublishForm?: (form: EditFormItem) => void;
  onArchiveForm?: (form: EditFormItem) => void;
  onRestoreForm?: (form: EditFormItem) => void;
  onDeleteForm?: (form: EditFormItem) => void;
}

// Editar/duplicar/publicar/arquivar/restaurar/excluir são ações de
// gerenciamento — só aparecem pra quem tem canManageResources; "Abrir" é
// leitura, disponível pra qualquer um com acesso à aba; "Abrir no Construtor" edita o conteúdo, então exige canManageResources.
// Por status (mesma regra do backend): rascunho → Publicar e Arquivar; publicado → Arquivar; arquivado →
// Desarquivar (volta para rascunho); encerrado → nenhuma das três. Com `sectionsCount`, "Publicar" fica
// desabilitado (com o motivo) enquanto o backend recusaria — formulário sem nenhuma seção. Com `form`
// (projetos vinculados), "Arquivar"/"Excluir" ficam desabilitados (com o motivo) quando o formulário
// está ligado a um projeto publicado — o backend recusaria (ver resourceLockReasons.helper.ts).
export const getFormItemActions = (
  canManageResources: boolean,
  status?: EditFormItem["status"],
  sectionsCount?: number,
  form?: Pick<EditFormItem, "projects">,
): ActionDropdownOption<FormRowActionType>[] => {
  const publishReadiness =
    status === "draft" && sectionsCount !== undefined
      ? computeFormPublishReadiness({ status, sectionsCount })
      : { canPublish: true, reason: undefined };
  const archiveLockReason = form ? getFormLockReason(form, "archive") : undefined;
  const deleteLockReason = form ? getFormLockReason(form, "delete") : undefined;

  return [
  ...(canManageResources
    ? ([
        { label: "Abrir no Construtor", value: "open-builder", icon: LuExternalLink },
      ] as ActionDropdownOption<FormRowActionType>[])
    : []),
  { label: "Ver", value: "open", icon: LuFileText, hasBottomDivider: true },
  ...(canManageResources
    ? ([
        { label: "Editar informações", value: "edit", icon: LuPencil },
        { label: "Duplicar", value: "duplicate", icon: LuCopy, hasBottomDivider: true },
        ...(status === "draft"
          ? [
              {
                label: "Publicar",
                value: "publish",
                icon: LuEye,
                hasBottomDivider: true,
                disabled: !publishReadiness.canPublish,
                description: publishReadiness.canPublish ? undefined : publishReadiness.reason,
              },
            ]
          : []),
        ...(status === "draft" || status === "published"
          ? [
              {
                label: "Arquivar",
                value: "archive",
                icon: LuArchive,
                hasBottomDivider: true,
                disabled: !!archiveLockReason,
                description: archiveLockReason,
              },
            ]
          : []),
        ...(status === "archived"
          ? [
              {
                label: "Desarquivar",
                value: "restore",
                icon: LuArchiveRestore,
                hasBottomDivider: true,
              },
            ]
          : []),
        {
          label: "Mover para lixeira",
          value: "delete",
          icon: LuTrash2,
          variant: "danger",
          disabled: !!deleteLockReason,
          description: deleteLockReason,
        },
      ] as ActionDropdownOption<FormRowActionType>[])
    : []),
  ];
};

export const handleFormItemAction = (
  value: string,
  form: EditFormItem,
  handlers?: FormItemActionHandlers,
) => {
  switch (value) {
    case "open":
      handlers?.onOpenForm?.(form);
      break;
    case "open-builder":
      handlers?.onOpenFormBuilder?.(form);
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
