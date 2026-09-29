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

const NOTIFY_ROLE_OPTIONS: PillSelectOption<EventRole>[] = [
  { value: "organizador", label: "Organizador" },
  { value: "administrador", label: "Administrador" },
  { value: "gerente", label: "Gerente" },
  { value: "avaliador", label: "Avaliador" },
];

const SettingNotificationGroup: React.FC = () => {
  const { control, watch } = useFormContext<CreateEventFormValues>();

  const emailOnMemberJoined = watch(
    "settings.notifications.emailOnMemberJoined",
  );
  const emailOnProjectFinalized = watch(
    "settings.notifications.emailOnProjectFinalized",
  );
  const notifyRolesActive = emailOnMemberJoined || emailOnProjectFinalized;

  return (
    <ContentGroup
      title="Notificações"
      groupIcon={<MdNotifications size={20} />}
    >
      <Controller
        control={control}
        name="settings.notifications.emailOnMemberJoined"
        defaultValue={false}
        render={({ field }) => (
          <CustomControlRow
            id="settings.notifications.emailOnMemberJoined"
            label="Alertar equipe ao entrar novo membro"
            description="Os papéis selecionados abaixo recebem email quando um usuário entra no evento."
            control={
              <MuiSwitchButton
                id={field.name}
                name={field.name}
                checked={!!field.value}
                onChange={(_, checked) => field.onChange(checked)}
                size="small"
                aria-label="Alertar equipe ao entrar novo membro"
              />
            }
            hasDivider
          />
        )}
      />

      <Controller
        control={control}
        name="settings.notifications.emailOnProjectFinalized"
        defaultValue={false}
        render={({ field }) => (
          <CustomControlRow
            id="settings.notifications.emailOnProjectFinalized"
            label="Alertar equipe ao finalizar projeto"
            description="Os papéis selecionados abaixo recebem email quando um projeto é totalmente avaliado (todas as avaliações concluídas)."
            control={
              <MuiSwitchButton
                id={field.name}
                name={field.name}
                checked={!!field.value}
                onChange={(_, checked) => field.onChange(checked)}
                size="small"
                aria-label="Alertar equipe ao finalizar projeto"
              />
            }
            hasDivider
          />
        )}
      />

      <Controller
        control={control}
        name="settings.notifications.notifyRoles"
        defaultValue={[]}
        render={({ field }) => (
          <CustomControlRow
            id="settings.notifications.notifyRoles"
            label="Papéis que recebem alertas"
            description="Selecione quais papéis devem receber os alertas operacionais configurados acima."
            className={styles.notifyRolesControlRow}
            control={
              <PillSelectGroup<EventRole>
                options={NOTIFY_ROLE_OPTIONS}
                multiple
                values={(field.value as EventRole[]) ?? []}
                onChangeMultiple={field.onChange}
                variant="default"
                size="md"
                disabled={!notifyRolesActive}
              />
            }
          />
        )}
      />
    </ContentGroup>
  );
};

export default SettingNotificationGroup;
