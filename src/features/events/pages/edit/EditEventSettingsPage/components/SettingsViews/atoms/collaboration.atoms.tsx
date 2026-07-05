import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import { FullEventSettingsSchemaType } from "@/shared/constants/validations/event/edit/editEventSchema";

export const SettingCollaborationPresence: React.FC = () => {
  const { control } = useFormContext<FullEventSettingsSchemaType>();
  return (
    <Controller
      control={control}
      name="collaboration.presenceEnabled"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="collaboration.presenceEnabled"
          label="Mostrar presença online"
          description="Exibir quais membros estão online no momento."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Mostrar presença online"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingCollaborationShowCursors: React.FC = () => {
  const { control } = useFormContext<FullEventSettingsSchemaType>();
  return (
    <Controller
      control={control}
      name="collaboration.showCursors"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="collaboration.showCursors"
          label="Mostrar cursores"
          description="Exibir cursores de outros usuários durante edição colaborativa."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Mostrar cursores"
            />
          }
          compact
        />
      )}
    />
  );
};
