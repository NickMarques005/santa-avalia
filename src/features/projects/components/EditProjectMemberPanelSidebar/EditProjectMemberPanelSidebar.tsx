import React, { useEffect } from "react";
import { FaUser } from "react-icons/fa";
import { TbUserEdit } from "react-icons/tb";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import RetractableSidebar from "@/shared/components/overlay/sidebar/RetractableSidebar";
import Button from "@/shared/components/controls/toggle/button/Button";
import FormField from "@/shared/components/form/FormField";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";
import ImageUploadField from "@/shared/components/controls/input/ImageUploadField";
import { useImageHandling } from "@/shared/hooks/ui/image/useImageHandling";
import {
  projectGroupMemberSchema,
  ProjectGroupMemberFieldValue,
} from "@/features/projects/constants/projectFieldsSchema";
import styles from "./EditProjectMemberPanelSidebar.module.scss";

interface EditProjectMemberPanelSidebarProps {
  open: boolean;
  onClose: () => void;
  // membro sendo editado no momento — null enquanto nenhum está selecionado
  // (o painel ainda pode estar fechando, ver `open`)
  member: ProjectGroupMemberFieldValue | null;
  // só chamado quando o usuário confirma em "Concluído" — fechar de
  // qualquer outra forma (X, backdrop, ESC) descarta as edições locais
  onCommit: (values: ProjectGroupMemberFieldValue) => void;
}

// Form próprio e local, separado do form principal do painel de criação —
// só reflete no grupo (ProjectGroupMembersField) quando "Concluído" é
// clicado (onCommit). Mesmo estilo do EditDisciplinePanelSidebar.
const EditProjectMemberPanelSidebar: React.FC<EditProjectMemberPanelSidebarProps> = ({
  open,
  onClose,
  member,
  onCommit,
}) => {
  const methods = useForm<ProjectGroupMemberFieldValue>({
    resolver: zodResolver(projectGroupMemberSchema),
    mode: "onChange",
  });

  // Reseta o form local só quando um membro DIFERENTE é aberto — não a cada
  // re-render do pai (aconteceria a cada keystroke se dependesse do próprio
  // `member`).
  useEffect(() => {
    if (member) methods.reset(member);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [member?.id]);

  const avatar = useImageHandling({
    context: "project-group-member",
    initialUrl: member?.avatar ?? null,
    initialImageId: member?.avatarImageId ?? null,
    onImageUpload: (url, imageId) => {
      methods.setValue("avatar", url, { shouldDirty: true });
      methods.setValue("avatarImageId", imageId, { shouldDirty: true });
    },
    onImageRemove: () => {
      methods.setValue("avatar", null, { shouldDirty: true });
      methods.setValue("avatarImageId", null, { shouldDirty: true });
    },
  });

  // O sidebar é reaproveitado entre membros diferentes (não remonta) — sem
  // isto, o hook não reflete o avatar do membro recém-aberto.
  useEffect(() => {
    avatar.reset(member?.avatar ?? null, member?.avatarImageId ?? null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [member?.id]);

  const commitAndClose = (values: ProjectGroupMemberFieldValue) => {
    onCommit(values);
    onClose();
  };

  return (
    <RetractableSidebar
      open={open}
      onClose={onClose}
      contained
      size="sm"
      title="Editar membro"
      subtitle="Atualize os dados desse integrante da equipe."
      icon={TbUserEdit}
      footer={
        <Button
          type="button"
          scheme="primary"
          variant="glass"
          onClick={methods.handleSubmit(commitAndClose)}
          size="sm"
        >
          Concluído
        </Button>
      }
    >
      {member && (
        // FormProvider puro (sem <form>) — este sidebar vive aninhado dentro
        // do form principal do painel de criação (DOM-wise, via
        // FloatingPanelWrapper's `overlay`), e nunca depende de submit
        // nativo (o botão "Concluído" chama handleSubmit no onClick).
        <FormProvider {...methods}>
          <div className={styles.form}>
            <ImageUploadField
              previewUrl={avatar.previewUrl}
              uploading={avatar.uploading}
              onSelectImage={avatar.handleSelectImage}
              onRemoveImage={
                avatar.previewUrl ? () => void avatar.handleRemoveImage() : undefined
              }
              placeholderIcon={FaUser}
              placeholderText="Avatar"
              size={72}
            />

            <FormField name="name" controller>
              {({ field, fieldState }) => (
                <FormInputField
                  id={`project-member-edit-name-${member.id}`}
                  placeholder="Nome"
                  value={(field?.value as string) ?? ""}
                  onChange={field?.onChange}
                  onBlur={field?.onBlur}
                  errorMessage={fieldState?.error?.message}
                  showTitle
                  title="Nome"
                  required
                  theme="default"
                  showErrorBalloon={false}
                />
              )}
            </FormField>

            <FormField name="ra" controller>
              {({ field, fieldState }) => (
                <FormInputField
                  id={`project-member-edit-ra-${member.id}`}
                  placeholder="RA (opcional)"
                  value={(field?.value as string) ?? ""}
                  onChange={field?.onChange}
                  onBlur={field?.onBlur}
                  errorMessage={fieldState?.error?.message}
                  showTitle
                  title="RA"
                  theme="default"
                  showErrorBalloon={false}
                />
              )}
            </FormField>

            <FormField name="email" controller>
              {({ field, fieldState }) => (
                <FormInputField
                  id={`project-member-edit-email-${member.id}`}
                  placeholder="Email (opcional)"
                  value={(field?.value as string) ?? ""}
                  onChange={field?.onChange}
                  onBlur={field?.onBlur}
                  errorMessage={fieldState?.error?.message}
                  showTitle
                  title="Email"
                  theme="default"
                  showErrorBalloon={false}
                />
              )}
            </FormField>

            <FormField name="isLeader" controller>
              {({ field }) => (
                <CheckboxRow
                  id={`project-member-edit-leader-${member.id}`}
                  label="Líder do grupo"
                  checked={!!field?.value}
                  onChange={(checked) => field?.onChange(checked)}
                />
              )}
            </FormField>
          </div>
        </FormProvider>
      )}
    </RetractableSidebar>
  );
};

export default EditProjectMemberPanelSidebar;
