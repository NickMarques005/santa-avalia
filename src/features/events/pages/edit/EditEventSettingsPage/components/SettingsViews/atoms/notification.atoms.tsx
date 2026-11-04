import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import PillSelectGroup from "@/shared/components/controls/toggle/group/PillSelectGroup";
import { PillSelectOption } from "@/shared/components/controls/toggle/group/PillSelectGroup/types";
import { EventRole } from "@/features/events/types/event.structure.types";
import { EventSettings } from "@/features/events/types/event.settings.types";

// O canal (in-app/push/e-mail) é preferência de cada usuário; aqui o evento só decide
// quem da organização recebe os avisos e quais lembretes automáticos existem.

// Organizadores sempre recebem; estes são os cargos adicionais.
const NOTIFY_ROLE_OPTIONS: PillSelectOption<EventRole>[] = [
  { value: "administrador", label: "Administrador" },
  { value: "gerente", label: "Gerente" },
];

export const SettingNotificationNotifyRoles: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="notifications.notifyRoles"
      defaultValue={[]}
      render={({ field }) => (
        <FormControlRow
          id="notifications.notifyRoles"
          label="Cargos que recebem alertas"
          description="Além dos organizadores, estes cargos recebem os avisos de gestão do evento (início, falta pouco para acabar e encerramento)."
          control={
            <PillSelectGroup<EventRole>
              options={NOTIFY_ROLE_OPTIONS}
              multiple
              values={field.value ?? []}
              onChangeMultiple={field.onChange}
              variant="default"
              size="md"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

type ReminderName =
  | "notifications.reminders.beforeStart"
  | "notifications.reminders.endingSoon"
  | "notifications.reminders.pendingEvaluations";

const ReminderRow: React.FC<{ name: ReminderName; label: string; description: string }> = ({
  name,
  label,
  description,
}) => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name={name}
      defaultValue
      render={({ field }) => (
        <FormControlRow
          id={name}
          label={label}
          description={description}
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={field.value !== false}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label={label}
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingNotificationReminderBeforeStart: React.FC = () => (
  <ReminderRow
    name="notifications.reminders.beforeStart"
    label="Lembretes antes do início"
    description="Avisa os envolvidos 24 horas antes e a organização e os avaliadores 1 hora antes do início do evento."
  />
);

export const SettingNotificationReminderEndingSoon: React.FC = () => (
  <ReminderRow
    name="notifications.reminders.endingSoon"
    label="Aviso de que o evento está acabando"
    description="Avisa quem ainda tem avaliação pendente, e a organização, pouco antes do fim do evento."
  />
);

export const SettingNotificationReminderPendingEvaluations: React.FC = () => (
  <ReminderRow
    name="notifications.reminders.pendingEvaluations"
    label="Lembrete de avaliações pendentes"
    description="Lembra o avaliador, no máximo uma vez por dia, das avaliações que ainda não enviou."
  />
);
