import React, { useRef } from "react";
import { Controller, useFormContext } from "react-hook-form";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import styles from "./EditBasicInfoView.module.scss";
import {
  EditEventInfoFormValues,
  editEventInfoObjectSchema,
} from "@/features/events/constants/editEventInfoSchema";
import { MdEdit, MdEditCalendar } from "react-icons/md";
import { LuTrash } from "react-icons/lu";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import { useRequiredFields } from "@/shared/hooks/validation/useRequiredFields";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import FormViewContainer from "@/shared/components/composition/container/FormViewContainer";
import { useEditEventInfo } from "@/features/events/subfeatures/edit/contexts/EditEventInfoContext";

const EditBasicInfoView: React.FC = () => {
  const { control } = useFormContext<EditEventInfoFormValues>();
  const required = useRequiredFields(editEventInfoObjectSchema, ["name"]);
  const imageInputRef = useRef<HTMLInputElement | null>(null);

  const {
    imagePreviewUrl: previewUrl,
    imageUploading: uploading,
    handleSelectImage,
    handleRemoveImage,
  } = useEditEventInfo();

  const handlePickImage = () => imageInputRef.current?.click();

  return (
    <FormViewContainer>
      <CustomWrapper>
        <ContentSection
          title="Informações Básicas"
          description="Nome, resumo, descrição completa e imagem de capa do evento."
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
                  <div
                    className={styles.imageOverlay}
                    onClick={handlePickImage}
                  />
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
                    rows={3}
                    maxLength={160}
                    showCharCount
                    showTitle={true}
                    theme={"default"}
                    label={"Descrição curta"}
                  />
                )}
              />

              <Controller
                control={control}
                name="description"
                render={({ field }) => (
                  <FormTextAreaField
                    id="description"
                    value={field.value || ""}
                    onChange={(e) => {
                      if (typeof e === "string") field.onChange(e);
                      else field.onChange(e.target?.value);
                    }}
                    placeholder="Descrição completa do evento"
                    rows={6}
                    showTitle={true}
                    theme={"default"}
                    label={"Descrição completa"}
                  />
                )}
              />
            </div>
          </div>
        </ContentSection>
      </CustomWrapper>
    </FormViewContainer>
  );
};

export default EditBasicInfoView;
