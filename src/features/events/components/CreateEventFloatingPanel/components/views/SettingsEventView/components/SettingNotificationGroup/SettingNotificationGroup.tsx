import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import CustomControlRow from "@/shared/components/composition/row/CustomControlRow";
import { CreateEventFormValues } from "@/features/events/constants/createEventSchema";
import { MdNotifications } from "react-icons/md";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import PillSelectGroup from "@/shared/components/controls/toggle/group/PillSelectGroup";
import { PillSelectOption } from "@/shared/components/controls/toggle/group/PillSelectGroup/types";
import { EventRole } from "@/features/events/types/event.structure.types";
import styles from "./SettingNotificationGroup.module.scss";

// Organizadores sempre recebem; estes são os cargos adicionais.
const NOTIFY_ROLE_OPTIONS: PillSelectOption<EventRole>[] = [
  { value: "administrador", label: "Administrador" },
  { value: "gerente", label: "Gerente" },
];

type ReminderName =
  | "settings.notifications.reminders.beforeStart"
  | "settings.notifications.reminders.endingSoon"
  | "settings.notifications.reminders.pendingEvaluations";

const REMINDERS: { name: ReminderName; label: string; description: string }[] = [
  {
    name: "settings.notifications.reminders.beforeStart",
    label: "Lembretes antes do início",
    description: "Avisa os envolvidos 24 horas antes e a organização e os avaliadores 1 hora antes do início.",
  },
  {
    name: "settings.notifications.reminders.endingSoon",
    label: "Aviso de que o evento está acabando",
    description: "Avisa quem ainda tem avaliação pendente, e a organização, pouco antes do fim do evento.",
  },
  {
    name: "settings.notifications.reminders.pendingEvaluations",
    label: "Lembrete de avaliações pendentes",
    description: "Lembra o avaliador, no máximo uma vez por dia, das avaliações que ainda não enviou.",
  },
];

const SettingNotificationGroup: React.FC = () => {
  const { control } = useFormContext<CreateEventFormValues>();

  return (
    <ContentGroup
      title="Notificações"
      groupIcon={<MdNotifications size={20} />}
    >
      {REMINDERS.map(({ name, label, description }) => (
        <Controller
          key={name}
          control={control}
          name={name}
          defaultValue
          render={({ field }) => (
            <CustomControlRow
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
              hasDivider
            />
          )}
        />
      ))}

      <Controller
        control={control}
        name="settings.notifications.notifyRoles"
        defaultValue={[]}
        render={({ field }) => (
          <CustomControlRow
            id="settings.notifications.notifyRoles"
            label="Cargos que recebem alertas"
            description="Além dos organizadores, estes cargos recebem os avisos de gestão do evento (início, falta pouco para acabar e encerramento)."
            className={styles.notifyRolesControlRow}
            control={
              <PillSelectGroup<EventRole>
                options={NOTIFY_ROLE_OPTIONS}
                multiple
                values={(field.value as EventRole[]) ?? []}
                onChangeMultiple={field.onChange}
                variant="default"
                size="md"
              />
            }
          />
        )}
      />
    </ContentGroup>
  );
};

export default SettingNotificationGroup;
