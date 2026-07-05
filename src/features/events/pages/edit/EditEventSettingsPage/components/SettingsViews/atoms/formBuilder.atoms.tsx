import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import TextField from "@mui/material/TextField";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import { FullEventSettingsSchemaType } from "@/shared/constants/validations/event/edit/editEventSchema";

export const SettingFormBuilderEditsAfterSubmit: React.FC = () => {
  const { control } = useFormContext<FullEventSettingsSchemaType>();
  return (
    <Controller
      control={control}
      name="formBuilder.allowEditsAfterSubmit"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="formBuilder.allowEditsAfterSubmit"
          label="Editar após submissão"
          description="Permitir que usuários editem formulários já submetidos."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Permitir edições após submissão"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingFormBuilderMaxCollaborators: React.FC = () => {
  const { control } = useFormContext<FullEventSettingsSchemaType>();
  return (
    <Controller
      control={control}
      name="formBuilder.maxCollaboratorsPerBuild"
      defaultValue={null}
      render={({ field }) => (
        <FormControlRow
          id="formBuilder.maxCollaboratorsPerBuild"
          label="Máx. colaboradores por formulário"
          description="Limite de colaboradores por formulário. Deixe em branco para sem limite."
          control={
            <TextField
              value={field.value ?? ""}
              onChange={(e) =>
                field.onChange(e.target.value ? Number(e.target.value) : null)
              }
              type="number"
              size="small"
              placeholder="Ex.: 5"
              inputProps={{ min: 1 }}
              style={{ width: 140 }}
              aria-label="Máximo de colaboradores por formulário"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingFormBuilderRequiredFields: React.FC = () => {
  const { control } = useFormContext<FullEventSettingsSchemaType>();
  return (
    <Controller
      control={control}
      name="formBuilder.requiredFields"
      defaultValue={[]}
      render={({ field }) => (
        <FormControlRow
          id="formBuilder.requiredFields"
          label="Campos obrigatórios"
          description="Lista de campos que devem ser preenchidos (separados por vírgula)."
          control={
            <TextField
              value={field.value?.join(", ") ?? ""}
              onChange={(e) =>
                field.onChange(
                  e.target.value
                    .split(",")
                    .map((v) => v.trim())
                    .filter(Boolean),
                )
              }
              size="small"
              placeholder="Ex.: grade, comment, feedback"
              style={{ width: 300 }}
              aria-label="Campos obrigatórios"
            />
          }
          compact
        />
      )}
    />
  );
};
