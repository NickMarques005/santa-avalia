import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import TextField from "@mui/material/TextField";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import { FullEventSettingsSchemaType } from "@/shared/constants/validations/event/edit/editEventSchema";

export const SettingEvaluationAnonymous: React.FC = () => {
  const { control } = useFormContext<FullEventSettingsSchemaType>();
  return (
    <Controller
      control={control}
      name="evaluation.anonymous"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="evaluation.anonymous"
          label="Avaliações anônimas"
          description="Ocultar identidade dos avaliadores nos resultados."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Avaliações anônimas"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingEvaluationFeedbackPublic: React.FC = () => {
  const { control } = useFormContext<FullEventSettingsSchemaType>();
  return (
    <Controller
      control={control}
      name="evaluation.feedbackVisibleToPublic"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="evaluation.feedbackVisibleToPublic"
          label="Feedback público"
          description="Permitir que todos os usuários vejam feedbacks das avaliações."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Feedback visível ao público"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingEvaluationMultipleRounds: React.FC = () => {
  const { control } = useFormContext<FullEventSettingsSchemaType>();
  return (
    <Controller
      control={control}
      name="evaluation.multipleRounds"
      defaultValue={1}
      render={({ field }) => (
        <FormControlRow
          id="evaluation.multipleRounds"
          label="Rodadas de avaliação"
          description="Número de rodadas de avaliação permitidas para cada projeto."
          control={
            <TextField
              value={field.value ?? 1}
              onChange={(e) =>
                field.onChange(e.target.value ? Number(e.target.value) : 1)
              }
              type="number"
              size="small"
              placeholder="Ex.: 2"
              inputProps={{ min: 1, max: 10 }}
              style={{ width: 140 }}
              aria-label="Rodadas de avaliação"
            />
          }
          compact
        />
      )}
    />
  );
};
