import React from "react";
import { useFormContext } from "react-hook-form";
import { FaGraduationCap } from "react-icons/fa6";
import FormField from "@/shared/components/form/FormField";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import ImageUploadField from "@/shared/components/controls/input/ImageUploadField";
import { useImageHandling } from "@/shared/hooks/ui/image/useImageHandling";
import AcademicResponsiblesField from "@/features/disciplines/components/AcademicResponsiblesField";
import { AcademicResponsible } from "@/features/disciplines/types/discipline.types";
import { DisciplineFieldsFormProps } from "./types";
import styles from "./DisciplineFieldsForm.module.scss";

// Conjunto de campos de 1 disciplina
// Utiliza useFormContext portanto precisa ter form configurado
const DisciplineFieldsForm: React.FC<DisciplineFieldsFormProps> = ({
  disciplineId,
  initialAvatarUrl = null,
  initialImageId = null,
}) => {
  const { setValue } = useFormContext();

  const image = useImageHandling({
    context: "discipline",
    initialUrl: initialAvatarUrl,
    initialImageId,
    onImageUpload: (url, imageId) => {
      setValue("avatarUrl", url, {
        shouldDirty: true,
        shouldValidate: true,
      });
      setValue("image", { url, imageId }, { shouldDirty: true });
    },
    onImageRemove: () => {
      setValue("avatarUrl", undefined, {
        shouldDirty: true,
        shouldValidate: true,
      });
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
          onRemoveImage={
            image.previewUrl ? () => void image.handleRemoveImage() : undefined
          }
          placeholderIcon={FaGraduationCap}
          placeholderText="Imagem da disciplina"
          size={128}
        />
      </div>
      <FormField name="name" controller>
            {({ field, fieldState }) => (
              <FormInputField
                id={`discipline-name-${disciplineId}`}
                placeholder="Ex: Ciência da Computação"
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
            id={`discipline-description-${disciplineId}`}
            value={(field?.value as string) ?? ""}
            onChange={(e) => field?.onChange(e?.target?.value ?? e)}
            onBlur={field?.onBlur}
            placeholder="Descreva brevemente essa disciplina (opcional)"
            rows={3}
            maxLength={100}
            showCharCount
            showTitle
            label="Descrição"
            theme="default"
            errorMessage={fieldState?.error?.message}
          />
        )}
      </FormField>

      <div className={styles.responsiblesSection}>
        <span className={styles.responsiblesTitle}>
          Responsáveis acadêmicos
        </span>
        <FormField name="academicResponsibles" controller>
          {({ field }) => (
            <AcademicResponsiblesField
              value={(field?.value as AcademicResponsible[]) ?? []}
              onChange={(next) => field?.onChange(next)}
            />
          )}
        </FormField>
      </div>
    </div>
  );
};

export default DisciplineFieldsForm;
