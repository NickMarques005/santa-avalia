import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import TextField from "@mui/material/TextField";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import StandaloneMuiDatePicker from "@/shared/mui/components/picker/StandaloneMuiDatePicker";
import { EventSettings } from "@/features/events/types/event.settings.types";

export const SettingRegistrationEnabled: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="registration.enabled"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="registration.enabled"
          label="Habilitar inscrições"
          description="Permitir que usuários solicitem entrada voluntária no evento."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Habilitar inscrições"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingRegistrationApproval: React.FC = () => {
  const { control, watch } = useFormContext<EventSettings>();
  const registrationEnabled = watch("registration.enabled") || false;
  return (
    <Controller
      control={control}
      name="registration.requireApproval"
      defaultValue={true}
      render={({ field }) => (
        <FormControlRow
          id="registration.requireApproval"
          label="Exigir aprovação"
          description="Novas solicitações ficam pendentes até um gerente/administrador aprovar."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              disabled={!registrationEnabled}
              aria-label="Exigir aprovação para inscrições"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingRegistrationMaxParticipants: React.FC = () => {
  const { control, watch } = useFormContext<EventSettings>();
  const registrationEnabled = watch("registration.enabled") || false;
  return (
    <Controller
      control={control}
      name="registration.maxParticipants"
      defaultValue={null}
      render={({ field }) => (
        <FormControlRow
          id="registration.maxParticipants"
          label="Vagas máximas"
          description="Limite de membros que podem ser aceitos. Deixe em branco para sem limite."
          control={
            <TextField
              value={field.value ?? ""}
              onChange={(e) =>
                field.onChange(e.target.value ? Math.max(1, Math.trunc(Number(e.target.value))) : null)
              }
              type="number"
              size="small"
              placeholder="Ex.: 200"
              disabled={!registrationEnabled}
              inputProps={{ min: 1 }}
              style={{ width: 140 }}
              aria-label="Vagas máximas"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingRegistrationDeadline: React.FC = () => {
  const { control, watch } = useFormContext<EventSettings>();
  const registrationEnabled = watch("registration.enabled") || false;
  return (
    <Controller
      control={control}
      name="registration.registrationDeadline"
      defaultValue={null}
      render={({ field }) => (
        <FormControlRow
          id="registration.registrationDeadline"
          label="Prazo de inscrição"
          description="Data limite para submissão de solicitações. Deixe em branco para sem prazo."
          control={
            <StandaloneMuiDatePicker
              value={field.value}
              onChange={(date) => field.onChange(date || null)}
              placeholder="Sem prazo"
              disabled={!registrationEnabled}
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

export const SettingRegistrationAllowDirectAdd: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="registration.allowDirectAdd"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="registration.allowDirectAdd"
          label="Adicionar membros diretamente"
          description="Organizadores podem adicionar membros ao evento sem precisar de convite/aceite."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Adicionar membros diretamente"
            />
          }
          compact
        />
      )}
    />
  );
};
