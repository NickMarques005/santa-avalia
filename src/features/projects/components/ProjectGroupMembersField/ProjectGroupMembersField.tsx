import React, { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import { FaUser } from "react-icons/fa";
import { LuPlus, LuTrash2, LuPencil } from "react-icons/lu";
import { useFieldArray, useFormContext } from "react-hook-form";
import Button from "@/shared/components/controls/toggle/button/Button";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";
import ImageUploadField from "@/shared/components/controls/input/ImageUploadField";
import FieldErrorMessage from "@/shared/components/display/error/FieldErrorMessage";
import ProjectTeamMemberCard from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditProjectDetailPage/components/ProjectTeamMemberCard";
import { generateFakeId } from "@/shared/utils/id/generateFakeId";
import { useImageHandling } from "@/shared/hooks/ui/image/useImageHandling";
import type {
  ProjectBasicFieldsValues,
  ProjectGroupMemberFieldValue,
} from "@/features/projects/constants/projectFieldsSchema";
import styles from "./ProjectGroupMembersField.module.scss";

interface DraftMember {
  name: string;
  email: string;
  ra: string;
  avatar: string | null;
  avatarImageId: string | null;
  isLeader: boolean;
}

const EMPTY_DRAFT: DraftMember = {
  name: "",
  email: "",
  ra: "",
  avatar: null,
  avatarImageId: null,
  isLeader: false,
};

const toDraft = (member: ProjectGroupMemberFieldValue): DraftMember => ({
  name: member.name ?? "",
  email: member.email ?? "",
  ra: member.ra ?? "",
  avatar: member.avatar ?? null,
  avatarImageId: member.avatarImageId ?? null,
  isLeader: !!member.isLeader,
});

export interface ProjectGroupMembersFieldHandle {
  // usado pelo painel de criação pra aplicar a edição feita no sidebar
  // (RetractableSidebar vive fora desta árvore — ver CreateEventProjectFloatingPanel)
  updateMember: (index: number, values: ProjectGroupMemberFieldValue) => void;
}

interface ProjectGroupMembersFieldProps {
  // presente quando o caller oferece edição via painel —
  // omitido, os cards salvos entram em edição inline (ver MemberDraftFields
  // abaixo) já que abrir um RetractableSidebar dentro de outro não faz sentido
  // (caso do sidebar "Editar informações", ver EditCurrentEventProjectSidebarPanel).
  onEditMember?: (index: number, member: ProjectGroupMemberFieldValue) => void;
  selectedIndex?: number | null;
}

interface MemberDraftFieldsProps {
  idPrefix: string;
  draft: DraftMember;
  onChange: (draft: DraftMember) => void;
  onCancel: () => void;
  onConfirm: () => void;
  confirmLabel: string;
}

// Fields de nome/RA/email/líder compartilhados entre o form de "adicionar
// membro" e a edição inline de um card já salvo — mesmo conjunto de campos
// usado no sidebar de edição do fluxo de criação,
// pra manter os dois fluxos consistentes.
const MemberDraftFields: React.FC<MemberDraftFieldsProps> = ({
  idPrefix,
  draft,
  onChange,
  onCancel,
  onConfirm,
  confirmLabel,
}) => {
  // Cada MemberDraftFields monta do zero a cada edição/adição (ver uso
  // abaixo — só é renderizado enquanto isAdding/editingIndex aponta pra
  // ele), então `initialUrl`/`initialImageId` já refletem o draft certo
  // sem precisar de resync externo.
  const avatar = useImageHandling({
    context: "project-group-member",
    initialUrl: draft.avatar,
    initialImageId: draft.avatarImageId,
    onImageUpload: (url, imageId) =>
      onChange({ ...draft, avatar: url, avatarImageId: imageId }),
    onImageRemove: () => onChange({ ...draft, avatar: null, avatarImageId: null }),
  });

  return (
  <div className={styles.editRow}>
    <div className={styles.editRowTop}>
      <ImageUploadField
        previewUrl={avatar.previewUrl}
        uploading={avatar.uploading}
        onSelectImage={avatar.handleSelectImage}
        onRemoveImage={
          avatar.previewUrl ? () => void avatar.handleRemoveImage() : undefined
        }
        placeholderIcon={FaUser}
        placeholderText="Avatar"
        size={56}
      />
    <div className={styles.editRowFields}>
      <FormInputField
        id={`${idPrefix}-name`}
        placeholder="Nome"
        value={draft.name}
        onChange={(e) =>
          onChange({
            ...draft,
            name:
              (e as React.ChangeEvent<HTMLInputElement>)?.target?.value ?? "",
          })
        }
        showTitle
        title="Nome"
        required
        theme="default"
        width={"100%"}
        showErrorBalloon={false}
      />
      <FormInputField
        id={`${idPrefix}-ra`}
        placeholder="RA (opcional)"
        value={draft.ra}
        onChange={(e) =>
          onChange({
            ...draft,
            ra: (e as React.ChangeEvent<HTMLInputElement>)?.target?.value ?? "",
          })
        }
        showTitle
        title="RA"
        theme="default"
        width={"100%"}
        showErrorBalloon={false}
      />
      <div className={styles.editRowFieldFull}>
        <FormInputField
          id={`${idPrefix}-email`}
          placeholder="Email (opcional)"
          value={draft.email}
          onChange={(e) =>
            onChange({
              ...draft,
              email:
                (e as React.ChangeEvent<HTMLInputElement>)?.target?.value ?? "",
            })
          }
          showTitle
          title="Email"
          theme="default"
          showErrorBalloon={false}
        />
      </div>
    </div>
    </div>

    <div className={styles.editRowFooter}>
      <CheckboxRow
        id={`${idPrefix}-is-leader`}
        label="Líder do grupo"
        checked={draft.isLeader}
        onChange={(checked) => onChange({ ...draft, isLeader: checked })}
      />
      <div className={styles.editRowFooterActions}>
        <Button
          type="button"
          variant="outline"
          scheme="neutral"
          size="sm"
          onClick={onCancel}
        >
          Cancelar
        </Button>
        <Button
          type="button"
          variant="filled"
          scheme="primary"
          size="sm"
          onClick={onConfirm}
          disabled={!draft.name.trim()}
        >
          {confirmLabel}
        </Button>
      </div>
    </div>
  </div>
  );
};

// Lista dinâmica de ProjectGroupMember (adicionar/remover/editar) — usado
// tanto no painel de criação de projeto quanto no sidebar "Editar
// informações". Precisa estar dentro de um <BaseForm> (usa useFormContext).
const ProjectGroupMembersField = forwardRef<
  ProjectGroupMembersFieldHandle,
  ProjectGroupMembersFieldProps
>(({ onEditMember, selectedIndex = null }, ref) => {
  const {
    control,
    trigger,
    formState: { errors },
  } = useFormContext<ProjectBasicFieldsValues>();
  const { fields, append, remove, update } = useFieldArray({
    control,
    name: "groupMembers",
  });

  useImperativeHandle(ref, () => ({
    updateMember: (index, values) => update(index, values),
  }));

  // append/remove não passam por onChange/onBlur do input nenhum, então o
  // erro de "mínimo 1 membro" (setado por uma tentativa de submit anterior)
  // fica parado no formState até revalidar explicitamente — sem isto o erro
  // não some sozinho quando o primeiro membro é adicionado.
  useEffect(() => {
    if (errors.groupMembers) void trigger("groupMembers");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fields.length]);

  const [isAdding, setIsAdding] = useState(false);
  const [draft, setDraft] = useState<DraftMember>(EMPTY_DRAFT);

  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editDraft, setEditDraft] = useState<DraftMember>(EMPTY_DRAFT);

  const handleStartAdd = () => {
    setDraft(EMPTY_DRAFT);
    setIsAdding(true);
  };

  const handleCancelAdd = () => {
    setIsAdding(false);
    setDraft(EMPTY_DRAFT);
  };

  const handleConfirmAdd = () => {
    const name = draft.name.trim();
    if (!name) return;

    if (draft.isLeader) {
      fields.forEach((f, index) => {
        if (f.isLeader) update(index, { ...f, isLeader: false });
      });
    }

    append({
      id: generateFakeId(),
      name,
      email: draft.email.trim() || undefined,
      ra: draft.ra.trim() || undefined,
      avatar: draft.avatar ?? undefined,
      avatarImageId: draft.avatarImageId,
      isLeader: draft.isLeader || undefined,
    });
    setIsAdding(false);
    setDraft(EMPTY_DRAFT);
  };

  const handleStartInlineEdit = (
    index: number,
    member: ProjectGroupMemberFieldValue,
  ) => {
    setEditDraft(toDraft(member));
    setEditingIndex(index);
  };

  const handleCancelInlineEdit = () => {
    setEditingIndex(null);
    setEditDraft(EMPTY_DRAFT);
  };

  const handleConfirmInlineEdit = () => {
    if (editingIndex === null) return;
    const name = editDraft.name.trim();
    if (!name) return;

    if (editDraft.isLeader) {
      fields.forEach((f, index) => {
        if (index !== editingIndex && f.isLeader)
          update(index, { ...f, isLeader: false });
      });
    }

    update(editingIndex, {
      ...fields[editingIndex],
      name,
      email: editDraft.email.trim() || undefined,
      ra: editDraft.ra.trim() || undefined,
      avatar: editDraft.avatar ?? undefined,
      avatarImageId: editDraft.avatarImageId,
      isLeader: editDraft.isLeader || undefined,
    });
    setEditingIndex(null);
    setEditDraft(EMPTY_DRAFT);
  };

  return (
    <div className={styles.wrap}>
      {fields.length > 0 && (
        <div className={styles.list}>
          {fields.map((field, index) =>
            editingIndex === index ? (
              <MemberDraftFields
                key={field.id}
                idPrefix={`project-member-edit-${field.id}`}
                draft={editDraft}
                onChange={setEditDraft}
                onCancel={handleCancelInlineEdit}
                onConfirm={handleConfirmInlineEdit}
                confirmLabel="Salvar"
              />
            ) : (
              <div key={field.id} className={styles.savedRow}>
                <div className={styles.savedRowCard}>
                  <ProjectTeamMemberCard
                    member={field}
                    selected={index === selectedIndex}
                    onClick={
                      onEditMember
                        ? () => onEditMember(index, field)
                        : () => handleStartInlineEdit(index, field)
                    }
                  />
                </div>
                <div className={styles.savedRowActions}>
                  {!onEditMember && (
                    <Button
                      type="button"
                      variant="ghost"
                      scheme="neutral"
                      size="sm"
                      leftIcon={LuPencil}
                      className={styles.editButton}
                      onClick={() => handleStartInlineEdit(index, field)}
                      aria-label={`Editar ${field.name}`}
                    />
                  )}
                  <Button
                    type="button"
                    variant="ghost"
                    scheme="danger"
                    size="sm"
                    leftIcon={LuTrash2}
                    className={styles.removeButton}
                    onClick={() => remove(index)}
                    aria-label={`Remover ${field.name}`}
                  />
                </div>
              </div>
            ),
          )}
        </div>
      )}

      {isAdding ? (
        <MemberDraftFields
          idPrefix="project-member"
          draft={draft}
          onChange={setDraft}
          onCancel={handleCancelAdd}
          onConfirm={handleConfirmAdd}
          confirmLabel="Adicionar"
        />
      ) : (
        <Button
          type="button"
          variant="outline"
          scheme="neutral"
          size="sm"
          leftIcon={LuPlus}
          className={styles.addButton}
          onClick={handleStartAdd}
        >
          Adicionar membro
        </Button>
      )}

      <FieldErrorMessage message={errors.groupMembers?.message} />
    </div>
  );
});

ProjectGroupMembersField.displayName = "ProjectGroupMembersField";

export default ProjectGroupMembersField;
