import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import { FullEventSettingsSchemaType } from "@/shared/constants/validations/event/edit/editEventSchema";

export const SettingFeedbackEnabled: React.FC = () => {
  const { control } = useFormContext<FullEventSettingsSchemaType>();
  return (
    <Controller
      control={control}
      name="feedback.enabled"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="feedback.enabled"
          label="Habilitar feedback"
          description="Permitir que membros forneçam feedback sobre o evento."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Habilitar feedback"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingFeedbackAnonymous: React.FC = () => {
  const { control, watch } = useFormContext<FullEventSettingsSchemaType>();
  const feedbackEnabled = watch("feedback.enabled") || false;
  return (
    <Controller
      control={control}
      name="feedback.anonymousFeedback"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="feedback.anonymousFeedback"
          label="Feedback anônimo"
          description="Permitir que feedbacks sejam submetidos anonimamente."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              disabled={!feedbackEnabled}
              aria-label="Feedback anônimo"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingFeedbackPublicComments: React.FC = () => {
  const { control, watch } = useFormContext<FullEventSettingsSchemaType>();
  const feedbackEnabled = watch("feedback.enabled") || false;
  return (
    <Controller
      control={control}
      name="feedback.allowPublicComments"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="feedback.allowPublicComments"
          label="Comentários públicos"
          description="Permitir que membros façam comentários visíveis a todos."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              disabled={!feedbackEnabled}
              aria-label="Comentários públicos"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingFeedbackResultsVisibleToEvaluators: React.FC = () => {
  const { control, watch } = useFormContext<FullEventSettingsSchemaType>();
  const feedbackEnabled = watch("feedback.enabled") || false;
  return (
    <Controller
      control={control}
      name="feedback.resultsVisibleToAllEvaluators"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="feedback.resultsVisibleToAllEvaluators"
          label="Resultados visíveis entre avaliadores"
          description="Todos os avaliadores podem ver os resultados uns dos outros."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              disabled={!feedbackEnabled}
              aria-label="Resultados visíveis entre avaliadores"
            />
          }
          compact
        />
      )}
    />
  );
};
