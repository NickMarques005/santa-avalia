import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import { FullEventSettingsSchemaType } from "@/shared/constants/validations/event/edit/editEventSchema";

export const SettingSubmissionsEditsAfterDeadline: React.FC = () => {
  const { control } = useFormContext<FullEventSettingsSchemaType>();
  return (
    <Controller
      control={control}
      name="submissions.allowEditsAfterDeadline"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="submissions.allowEditsAfterDeadline"
          label="Edições após prazo"
          description="Permitir que membros editem projetos mesmo após o prazo de submissão."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Permitir edições após prazo"
            />
          }
          compact
        />
      )}
    />
  );
};
