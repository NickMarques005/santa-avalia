import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import { EventSettings } from "@/features/events/types/event.settings.types";
import { LuClock } from "react-icons/lu";

const digestFrequencyOptions = [
  { value: "immediate", label: "Imediato" },
  { value: "daily", label: "Diário" },
  { value: "weekly", label: "Semanal" },
];

export const SettingNotificationEmailMemberJoined: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="notifications.emailOnMemberJoined"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="notifications.emailOnMemberJoined"
          label="Email em nova entrada"
          description="Enviar email quando um novo membro entrar no evento."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Email em nova entrada de membro"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingNotificationEmailProjectFinalized: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="notifications.emailOnProjectFinalized"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="notifications.emailOnProjectFinalized"
          label="Email ao finalizar projeto"
          description="Enviar email quando um projeto for totalmente avaliado (todas as avaliações concluídas)."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Email ao finalizar projeto"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingNotificationPush: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="notifications.pushEnabled"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="notifications.pushEnabled"
          label="Notificações push"
          description="Habilitar notificações push para web e aplicativo móvel."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Habilitar notificações push"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingNotificationDigestFrequency: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="notifications.digestFrequency"
      defaultValue="immediate"
      render={({ field }) => (
        <FormControlRow
          id="notifications.digestFrequency"
          label="Frequência de notificações"
          description="Controla a frequência em que as notificações são enviadas."
          control={
            <SelectDropdown
              options={digestFrequencyOptions}
              selected={field.value}
              onChange={(val) => field.onChange(val)}
              placeholder="Selecione a frequência"
              labelText="Frequência"
              icon={LuClock}
              context="floating-panel"
            />
          }
          compact
        />
      )}
    />
  );
};
