import React, { useRef } from "react";
import { Controller, useFormContext } from "react-hook-form";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import styles from "./BasicInfoSection.module.scss";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";
import { MdEdit, MdEditCalendar } from "react-icons/md";
import { LuTrash } from "react-icons/lu";

const BasicInfoSection: React.FC = () => {
  const { control, setValue, watch } = useFormContext<CreateEventFormValues>();
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const imageUrl = watch("imageUrl");
  const handlePickImage = () => imageInputRef.current?.click();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const preview = URL.createObjectURL(file);
    setValue("imageUrl", preview, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const handleRemoveImage = () => {
    setValue("imageUrl", null, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  return (
    <ContentSection
      title="Informações Básicas"
      description="Preencha o nome do evento, um resumo curto e opcionalmente uma imagem de capa para identificação visual."
    >
      <div className={styles.twoColumn}>
        <div className={styles.imageColumn}>
          <div className={styles.imageBox}>
            {imageUrl ? (
              <img
                src={imageUrl}
                alt="Ilustração do evento"
                className={styles.image}
              />
            ) : (
              <div
                className={styles.placeholderOverlay}
                onClick={handlePickImage}
              >
                <div className={styles.iconContainer}>
                  <MdEditCalendar size={36} color="#9CA3AF" />
                </div>
                <span className={styles.placeholderText}>Adicionar imagem</span>
              </div>
            )}

            {imageUrl && (
              <div className={styles.imageOverlay} onClick={handlePickImage} />
            )}

            {imageUrl && (
              <div className={styles.imageActionsContainer}>
                <button
                  type="button"
                  className={styles.circleButton}
                  onClick={handlePickImage}
                >
                  <MdEdit size={18} color="#fff" />
                </button>
                <button
                  type="button"
                  className={styles.circleButton}
                  onClick={handleRemoveImage}
                >
                  <LuTrash size={18} color="#fff" />
                </button>
              </div>
            )}
          </div>

          <input
            ref={imageInputRef}
            type="file"
            accept="image/*"
            className={styles.hiddenFileInput}
            onChange={handleFileChange}
          />
        </div>

        <div className={styles.formColumn}>
          <Controller
            control={control}
            name="name"
            render={({ field }) => (
              <FormInputField
                id="name"
                autoComplete="name"
                value={field.value}
                onChange={(e) => field.onChange(e?.target?.value ?? e)}
                placeholder="Nome do evento"
                theme={"form"}
                title={"Nome"}
                showTitle={true}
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
                showTitle={true}
                height="100%"
                theme={"form"}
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
