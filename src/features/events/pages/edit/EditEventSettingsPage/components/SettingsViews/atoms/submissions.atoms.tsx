import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import TextField from "@mui/material/TextField";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import { EventSettings } from "@/features/events/types/event.settings.types";

export const SettingSubmissionsDeadline: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="submissions.deadline"
      defaultValue={null}
      render={({ field }) => (
        <FormControlRow
          id="submissions.deadline"
          label="Prazo de avaliação"
          description="Data até quando os projetos devem estar prontos para avaliação. Deixe em branco para sem prazo."
          control={
            <TextField
              value={field.value ?? ""}
              onChange={(e) => field.onChange(e.target.value || null)}
              type="date"
              size="small"
              InputLabelProps={{ shrink: true }}
              style={{ width: 200 }}
              aria-label="Prazo de avaliação"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingSubmissionsEditsAfterDeadline: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="submissions.allowEditsAfterDeadline"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="submissions.allowEditsAfterDeadline"
          label="Editar projeto após o prazo"
          description="Permite corrigir informações do projeto (não a avaliação em si) mesmo depois do prazo, pra viabilizar que ele seja avaliado."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Permitir edição do projeto após o prazo"
            />
          }
          compact
        />
      )}
    />
  );
};
