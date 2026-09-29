import React from "react";
import FormField from "@/shared/components/form/FormField";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import styles from "./EventFormBasicFieldsForm.module.scss";

export interface EventFormBasicInfoFieldsProps {
  formId?: string;
}

// Título e descrição do formulário. Precisa estar dentro de um <BaseForm>.
const EventFormBasicInfoFields: React.FC<EventFormBasicInfoFieldsProps> = ({
  formId = "new",
}) => {
  return (
    <div className={styles.fieldsForm}>
      <FormField name="title" controller>
        {({ field, fieldState }) => (
          <FormInputField
            id={`event-form-title-${formId}`}
            placeholder="Ex: Avaliação de Projeto Final"
            value={(field?.value as string) ?? ""}
            onChange={field?.onChange}
            onBlur={field?.onBlur}
            errorMessage={fieldState?.error?.message}
            showTitle
            title="Título"
            required
            theme="default"
            showErrorBalloon={false}
          />
        )}
      </FormField>

      <FormField name="description" controller>
        {({ field, fieldState }) => (
          <FormTextAreaField
            id={`event-form-description-${formId}`}
            value={(field?.value as string) ?? ""}
            onChange={(e) => field?.onChange(e?.target?.value ?? e)}
            onBlur={field?.onBlur}
            placeholder="Descreva brevemente esse formulário (opcional)"
            rows={3}
            maxLength={180}
            showCharCount
            showTitle
            label="Descrição"
            theme="default"
            errorMessage={fieldState?.error?.message}
          />
        )}
      </FormField>
    </div>
  );
};

export default EventFormBasicInfoFields;
