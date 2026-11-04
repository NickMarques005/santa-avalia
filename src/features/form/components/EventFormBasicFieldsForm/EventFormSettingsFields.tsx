import React from "react";
import FormField from "@/shared/components/form/FormField";
import FormSelectField from "@/shared/components/controls/input/FormSelectField";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";
import { formVisibilityOptions } from "@/features/form/constants/formVisibility.constants";
import { useWatch } from "react-hook-form";
import styles from "./EventFormBasicFieldsForm.module.scss";

export interface EventFormSettingsFieldsProps {
  formId?: string;
}

const scoringModeOptions = [
  { value: "none", label: "Sem pontuação" },
  { value: "enabled", label: "Com pontuação" },
];

const submissionModeOptions = [
  { value: "single", label: "Única submissão" },
  { value: "singleWithRevision", label: "Única, com revisão até o fim do evento" },
  { value: "multiple", label: "Múltiplas submissões" },
];

// Regras de preenchimento e pontuação do formulário. Precisa estar dentro de um <BaseForm>.
const EventFormSettingsFields: React.FC<EventFormSettingsFieldsProps> = ({
  formId = "new",
}) => {
  const scoringMode = useWatch({ name: "scoringMode" });

  return (
    <div className={styles.fieldsForm}>
      <FormField name="oneQuestionPerPage" controller>
        {({ field }) => (
          <CheckboxRow
            id={`event-form-one-question-per-page-${formId}`}
            label="Uma pergunta por página"
            hint="Mostra apenas uma pergunta por vez durante o preenchimento."
            checked={!!field?.value}
            onChange={(checked) => field?.onChange(checked)}
          />
        )}
      </FormField>

      <FormField name="scoringMode" controller>
        {({ field, fieldState }) => (
          <FormSelectField
            id={`event-form-scoring-mode-${formId}`}
            value={(field?.value as string) ?? "none"}
            onChange={(e) => field?.onChange(e.target.value)}
            options={scoringModeOptions}
            showTitle
            title="Pontuação"
            errorMessage={fieldState?.error?.message}
          />
        )}
      </FormField>

      {scoringMode === "none" && (
        <FormField name="requireManualFinalGrade" controller>
          {({ field }) => (
            <CheckboxRow
              id={`event-form-require-manual-final-grade-${formId}`}
              label="Exigir nota final do avaliador"
              hint="O avaliador informa uma nota ao finalizar. Use quando não há pontuação automática, mas você quer uma nota por avaliação."
              checked={!!field?.value}
              onChange={(checked) => field?.onChange(checked)}
            />
          )}
        </FormField>
      )}

      <FormField name="submissionMode" controller>
        {({ field, fieldState }) => (
          <FormSelectField
            id={`event-form-submission-mode-${formId}`}
            value={(field?.value as string) ?? "singleWithRevision"}
            onChange={(e) => field?.onChange(e.target.value)}
            options={submissionModeOptions}
            showTitle
            title="Submissão"
            errorMessage={fieldState?.error?.message}
          />
        )}
      </FormField>

      <FormField name="visibility" controller>
        {({ field, fieldState }) => (
          <FormSelectField
            id={`event-form-visibility-${formId}`}
            value={(field?.value as string) ?? "private"}
            onChange={(e) => field?.onChange(e.target.value)}
            options={formVisibilityOptions}
            showTitle
            title="Visibilidade"
            errorMessage={fieldState?.error?.message}
          />
        )}
      </FormField>
    </div>
  );
};

export default EventFormSettingsFields;
