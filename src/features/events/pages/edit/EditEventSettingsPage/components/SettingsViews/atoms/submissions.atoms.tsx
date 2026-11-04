import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import StandaloneMuiDatePicker from "@/shared/mui/components/picker/StandaloneMuiDatePicker";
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
          label="Prazo para editar os projetos"
          description="Até o fim deste dia os dados dos projetos (nome, descrição, equipe e disciplinas) podem ser editados; depois ficam travados, a menos que a opção abaixo esteja ligada. Em branco = sem prazo."
          control={
            <StandaloneMuiDatePicker
              value={field.value}
              onChange={(date) => field.onChange(date || null)}
              placeholder="Sem prazo"
              textFieldSx={{ width: 200 }}
              clearable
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
          label="Permitir editar após o prazo"
          description="Mantém a edição dos dados dos projetos liberada mesmo depois do prazo. Não afeta a avaliação em si."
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
