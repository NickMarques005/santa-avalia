import { RiEqualizerLine } from "react-icons/ri";
import SettingsSectionComponent from "@/features/form-builder/pages/BuildFormSettingsPage/components/SettingsSectionComponent";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import SettingsCheckboxMatrix, { SettingsCheckboxMatrixRow } from "@/shared/components/composition/settings/SettingsCheckboxMatrix";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader/BaseLoader";
import { useGetNotificationPreferences } from "@/features/settings/services/notifications/getNotificationPreferences";
import { useUpdateNotificationPreferences } from "@/features/settings/services/notifications/updateNotificationPreferences";
import {
  NOTIFICATION_CATEGORY_CHANNEL_SUPPORT,
  NOTIFICATION_CATEGORY_CONFIG,
  NOTIFICATION_CHANNEL_LABELS,
  NOTIFICATION_REQUIRED_IN_APP,
} from "@/features/settings/constants/notificationPreferences.config";
import {
  NOTIFICATION_CATEGORIES,
  NOTIFICATION_CHANNELS,
  NotificationCategory,
  NotificationChannel,
} from "@/features/settings/types/notificationPreferences.types";
import { requestToastService } from "@/resources/toast/requestToastService";

const CHANNEL_COLUMNS = NOTIFICATION_CHANNELS.map((channel) => ({ key: channel, label: NOTIFICATION_CHANNEL_LABELS[channel] }));

const NotificationMatrixSection = () => {
  const { data, isLoading } = useGetNotificationPreferences();
  const { mutate: updatePreferences } = useUpdateNotificationPreferences();
  const preferences = data?.data;

  const handleError = () => requestToastService.error("Não foi possível salvar a preferência. Tente novamente.");

  const toggleChannel = (category: NotificationCategory, channel: NotificationChannel, value: boolean) =>
    updatePreferences({ categories: { [category]: { [channel]: value } } }, { onError: handleError });

  const rows: SettingsCheckboxMatrixRow<NotificationChannel>[] = preferences
    ? NOTIFICATION_CATEGORIES.map((category) => {
        const config = NOTIFICATION_CATEGORY_CONFIG[category];
        const state = preferences.categories[category];
        const support = NOTIFICATION_CATEGORY_CHANNEL_SUPPORT[category];
        const inAppRequired = NOTIFICATION_REQUIRED_IN_APP.includes(category);
        const cells = Object.fromEntries(
          NOTIFICATION_CHANNELS.filter((channel) => support[channel]).map((channel) => [
            channel,
            {
              checked: state[channel],
              onChange: (checked: boolean) => toggleChannel(category, channel, checked),
              // Push depende do in-app (toda push tem registro no app) e da chave geral.
              disabled:
                (channel === "inApp" && inAppRequired) ||
                (channel === "push" && (!preferences.pushEnabled || !state.inApp)),
            },
          ]),
        );
        return { key: category, title: config.title, description: config.description, cells };
      })
    : [];

  return (
    <SettingsSectionComponent
      section={{
        id: "notification-matrix",
        title: "O que você quer receber",
        description: "Escolha, por tipo de aviso, onde ele deve chegar até você.",
        icon: RiEqualizerLine,
      }}
    >
      {isLoading || !preferences ? (
        <BaseLoader color="#666" />
      ) : (
        <>
          <SettingsCheckboxMatrix
            columns={[]}
            rows={[
              {
                key: "push",
                title: "Receber notificações push",
                description: "Chave geral: desligada, nenhum aviso push é enviado a nenhum dos seus dispositivos.",
                control: (
                  <MuiSwitchButton
                    checked={preferences.pushEnabled}
                    onChange={(event) => updatePreferences({ pushEnabled: event.target.checked }, { onError: handleError })}
                    activeGradient={"linear-gradient(135deg, #ef8a8a, #d10d0d)"}
                    size="medium"
                  />
                ),
              },
            ]}
          />
          <SettingsCheckboxMatrix columns={CHANNEL_COLUMNS} rows={rows} />
        </>
      )}
    </SettingsSectionComponent>
  );
};

export default NotificationMatrixSection;
