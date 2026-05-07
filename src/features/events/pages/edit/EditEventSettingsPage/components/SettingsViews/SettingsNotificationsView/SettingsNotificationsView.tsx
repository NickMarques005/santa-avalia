import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import { FullEventSettingsSchemaType } from "@/shared/constants/validations/event/edit/editEventSchema";
import styles from "../SettingsViews.module.scss";
import { LuClock } from "react-icons/lu";

const digestFrequencyOptions = [
  {
    value: "immediate",
    label: "Imediato",
  },
  {
    value: "daily",
    label: "Diário",
  },
  {
    value: "weekly",
    label: "Semanal",
  },
];

const SettingsNotificationsView: React.FC = () => {
  const { control } = useFormContext<FullEventSettingsSchemaType>();
  return (
    <div className={styles.viewContent}>
      <Controller
        control={control}
        name="notifications.emailOnRegistration"
        defaultValue={false}
        render={({ field }) => (
          <FormControlRow
            id="notifications.emailOnRegistration"
            label="Email em nova inscrição"
            description="Enviar email quando um novo usuário se inscrever no evento."
            control={
              <MuiSwitchButton
                id={field.name}
                name={field.name}
                checked={!!field.value}
                onChange={(_, checked) => field.onChange(checked)}
                size="small"
                aria-label="Email em nova inscrição"
              />
            }
            compact
            hasDivider
          />
        )}
      />

      <Controller
        control={control}
        name="notifications.emailOnProjectSubmission"
        defaultValue={false}
        render={({ field }) => (
          <FormControlRow
            id="notifications.emailOnProjectSubmission"
            label="Email em submissão de projeto"
            description="Enviar email quando um projeto for submetido."
            control={
              <MuiSwitchButton
                id={field.name}
                name={field.name}
                checked={!!field.value}
                onChange={(_, checked) => field.onChange(checked)}
                size="small"
                aria-label="Email em submissão de projeto"
              />
            }
            compact
            hasDivider
          />
        )}
      />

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

      <Controller
        control={control}
        name="notifications.digestFrequency"
        defaultValue="immediate"
        render={({ field }) => (
          <FormControlRow
            id="notifications.digestFrequency"
            label="Frequência de Notificações"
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
    </div>
  );
};
export default SettingsNotificationsView;
