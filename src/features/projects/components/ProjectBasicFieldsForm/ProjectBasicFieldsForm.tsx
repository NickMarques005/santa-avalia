import React from "react";
import { useFormContext } from "react-hook-form";
import { TbFolderPlus } from "react-icons/tb";
import FormField from "@/shared/components/form/FormField";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import ImageUploadField from "@/shared/components/controls/input/ImageUploadField";
import { useImageHandling } from "@/shared/hooks/ui/image/useImageHandling";
import styles from "./ProjectBasicFieldsForm.module.scss";

export interface ProjectBasicFieldsFormProps {
  projectId?: string;
  initialAvatarUrl?: string | null;
  initialImageId?: string | null;
}

const ProjectBasicFieldsForm: React.FC<ProjectBasicFieldsFormProps> = ({
  projectId = "new",
  initialAvatarUrl = null,
  initialImageId = null,
}) => {
  const { setValue } = useFormContext();

  const image = useImageHandling({
    context: "project",
    initialUrl: initialAvatarUrl,
    initialImageId,
    onImageUpload: (url, imageId) => {
      setValue("avatarUrl", url, { shouldDirty: true, shouldValidate: true });
      setValue("image", { url, imageId }, { shouldDirty: true });
    },
    onImageRemove: () => {
      setValue("avatarUrl", undefined, { shouldDirty: true, shouldValidate: true });
      setValue("image", null, { shouldDirty: true });
    },
  });

  return (
    <div className={styles.fieldsForm}>
      <div className={styles.topRow}>
        <ImageUploadField
          previewUrl={image.previewUrl}
          uploading={image.uploading}
          onSelectImage={image.handleSelectImage}
          onDropFile={image.handleUploadFile}
          onRemoveImage={
            image.previewUrl ? () => void image.handleRemoveImage() : undefined
          }
          placeholderIcon={TbFolderPlus}
          placeholderText="Imagem do projeto"
          size={128}
          aspectRatio={4 / 3}
        />

        <div className={styles.mainFields}>
          <FormField name="name" controller>
            {({ field, fieldState }) => (
              <FormInputField
                id={`project-name-${projectId}`}
                placeholder="Ex: Sistema de Irrigação Automatizada"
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

          <FormField name="description" controller>
            {({ field, fieldState }) => (
              <FormTextAreaField
                id={`project-description-${projectId}`}
                value={(field?.value as string) ?? ""}
                onChange={(e) => field?.onChange(e?.target?.value ?? e)}
                onBlur={field?.onBlur}
                placeholder="Descreva brevemente o projeto (opcional)"
                rows={3}
                maxLength={1000}
                showCharCount
                showTitle
                label="Descrição"
                theme="default"
                errorMessage={fieldState?.error?.message}
              />
            )}
          </FormField>
        </div>
      </div>
    </div>
  );
};

export default ProjectBasicFieldsForm;
