// src/features/events/create/sections/BasicInfoSection.tsx
import React, { useRef } from "react";
import { Controller, useFormContext } from "react-hook-form";
import FormSection from "@/shared/components/form/FormSection";
import FormInputField from "@/shared/components/input/FormInputField";
import FormTextAreaField from "@/shared/components/textarea/FormTextAreaField";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./BasicInfoSection.module.scss";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";

const BasicInfoSection: React.FC = () => {
    const { control, setValue, watch } = useFormContext<CreateEventFormValues>();
    const imageInputRef = useRef<HTMLInputElement | null>(null);
    const imageUrl = watch("imageUrl");

    const handlePickImage = () => imageInputRef.current?.click();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const preview = URL.createObjectURL(file);
        setValue("imageUrl", preview, { shouldValidate: true, shouldDirty: true });
    };

    const handleRemoveImage = () => {
        setValue("imageUrl", null, { shouldValidate: true, shouldDirty: true });
    };

    return (
        <FormSection title="Informações Básicas" description="Preencha o nome do evento, um resumo curto e opcionalmente uma imagem de capa para identificação visual.">
            <div className={styles.twoColumn}>
                <div className={styles.imageColumn}>
                    <div className={styles.imageBox}>
                        {imageUrl ? (
                            <img src={imageUrl} alt="Ilustração do evento" className={styles.image} />
                        ) : (
                            <div className={styles.placeholderOverlay} onClick={handlePickImage}>
                                <div className={styles.iconContainer}>
                                    <BaseIcon name="MdEditCalendar" size={36} color="#9CA3AF" />
                                </div>
                                <span className={styles.placeholderText}>Adicionar imagem</span>
                            </div>
                        )}

                        {imageUrl && <div className={styles.imageOverlay} onClick={handlePickImage} />}

                        {imageUrl && (
                            <div className={styles.imageActionsContainer}>
                                <button type="button" className={styles.circleButton} onClick={handlePickImage}>
                                    <BaseIcon name="MdEdit" size={18} color="#fff" />
                                </button>
                                <button type="button" className={styles.circleButton} onClick={handleRemoveImage}>
                                    <BaseIcon name="LuTrash" size={18} color="#fff" />
                                </button>
                            </div>
                        )}
                    </div>

                    <input ref={imageInputRef} type="file" accept="image/*" className={styles.hiddenFileInput} onChange={handleFileChange} />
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
                                onChange={(e) => field.onChange((e)?.target?.value ?? e)}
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
                                    else field.onChange((e).target?.value);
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
        </FormSection>
    );
};

export default BasicInfoSection;