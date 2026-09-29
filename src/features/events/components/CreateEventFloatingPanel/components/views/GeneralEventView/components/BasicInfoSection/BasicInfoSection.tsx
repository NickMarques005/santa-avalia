import React, { useRef } from "react";
import { Controller, useFormContext } from "react-hook-form";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import styles from "./BasicInfoSection.module.scss";
import {
  CreateEventFormValues,
  createEventSchema,
} from "@/features/events/constants/createEventSchema";
import { MdEdit, MdEditCalendar } from "react-icons/md";
import { LuTrash } from "react-icons/lu";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import { useRequiredFields } from "@/shared/hooks/validation/useRequiredFields";
import { useCreateEventForm } from "@/features/desktop/contexts/CreateEventContext";

const BasicInfoSection: React.FC = () => {
  const { control } = useFormContext<CreateEventFormValues>();
  const required = useRequiredFields(createEventSchema, ["name"]);
  const imageInputRef = useRef<HTMLInputElement | null>(null);

  // Imagem vem do CreateEventFormProvider (não de um useImageHandling local)
  // — essa seção desmonta/remonta a cada troca de aba (BaseViewNavigation usa
  // key por view), então manter o estado da imagem aqui perdia o preview de
  // um upload já feito ao voltar pra essa aba, mesmo com imageUrl/imageId
  // corretos no form.
  const {
    imagePreviewUrl: previewUrl,
    imageUploading: uploading,
    handleSelectImage,
    handleRemoveImage,
  } = useCreateEventForm();

  const handlePickImage = () => imageInputRef.current?.click();

  return (
    <ContentSection
      title="Informações Básicas"
      description="Preencha o nome do evento, um resumo curto e opcionalmente uma imagem de capa para identificação visual."
    >
      <div className={styles.twoColumn}>
        <div className={styles.imageColumn}>
          <div className={styles.imageBox}>
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Ilustração do evento"
                className={styles.image}
              />
            ) : (
              <div
                className={styles.placeholderOverlay}
                onClick={handlePickImage}
              >
                <div className={styles.iconContainer}>
                  {uploading ? (
                    <span className={styles.uploadingIndicator}>
                      <BaseLoader color={"#9CA3AF"} size={24} />
                    </span>
                  ) : (
                    <MdEditCalendar size={36} color="#9CA3AF" />
                  )}
                </div>
                <span className={styles.placeholderText}>
                  {uploading ? "Enviando..." : "Adicionar imagem"}
                </span>
              </div>
            )}

            {previewUrl && (
              <div className={styles.imageOverlay} onClick={handlePickImage} />
            )}

            {previewUrl && (
              <div className={styles.imageActionsContainer}>
                <button
                  type="button"
                  className={styles.circleButton}
                  onClick={handlePickImage}
                  disabled={uploading}
                >
                  <MdEdit size={18} color="#fff" />
                </button>
                <button
                  type="button"
                  className={styles.circleButton}
                  onClick={() => void handleRemoveImage()}
                  disabled={uploading}
                >
                  <LuTrash size={18} color="#fff" />
                </button>
              </div>
            )}
          </div>

          <input
            ref={imageInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className={styles.hiddenFileInput}
            onChange={handleSelectImage}
          />
        </div>

        <div className={styles.formColumn}>
          <Controller
            control={control}
            name="name"
            render={({ field, fieldState }) => (
              <FormInputField
                ref={field.ref}
                id="name"
                autoComplete="name"
                value={field.value}
                onChange={(e) => field.onChange(e?.target?.value ?? e)}
                onBlur={field.onBlur}
                placeholder="Nome do evento"
                theme={"default"}
                title={"Nome"}
                showTitle={true}
                showErrorBalloon={false}
                required={required.name}
                errorMessage={fieldState.error?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="shortDescription"
            render={({ field }) => (
              <FormTextAreaField
                id="shortDescription"
                value={field.value || ""}
                onChange={(e) => {
                  if (typeof e === "string") field.onChange(e);
                  else field.onChange(e.target?.value);
                }}
                placeholder="Resumo (máx 160 caracteres)"
                rows={4}
                maxLength={160}
                showCharCount
                showTitle={true}
                height={"100%"}
                theme={"default"}
                label={"Descrição curta"}
              />
            )}
          />
        </div>
      </div>
    </ContentSection>
  );
};

export default BasicInfoSection;
