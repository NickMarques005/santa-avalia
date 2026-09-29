import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import { EventSettings } from "@/features/events/types/event.settings.types";

export const SettingDisplayShowProjects: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="display.showProjects"
      defaultValue={true}
      render={({ field }) => (
        <FormControlRow
          id="display.showProjects"
          label="Exibir projetos"
          description="Mostra a lista de projetos submetidos na página pública do evento."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Exibir projetos"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingDisplayShowDisciplines: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="display.showDisciplines"
      defaultValue={true}
      render={({ field }) => (
        <FormControlRow
          id="display.showDisciplines"
          label="Exibir disciplinas"
          description="Mostra as disciplinas relacionadas ao evento."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Exibir disciplinas"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingDisplayShowMembers: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="display.showMembers"
      defaultValue={true}
      render={({ field }) => (
        <FormControlRow
          id="display.showMembers"
          label="Exibir membros"
          description="Mostra a lista de membros participantes na página pública do evento."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Exibir membros"
            />
          }
          compact
        />
      )}
    />
  );
};
