import { RiEqualizerLine } from "react-icons/ri";
import SettingsSectionComponent from "@/features/form-builder/pages/BuildFormSettingsPage/components/SettingsSectionComponent";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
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
import styles from "./NotificationMatrixSection.module.scss";

const NotificationMatrixSection = () => {
  const { data, isLoading } = useGetNotificationPreferences();
  const { mutate: updatePreferences } = useUpdateNotificationPreferences();
  const preferences = data?.data;

  const handleError = () => requestToastService.error("Não foi possível salvar a preferência. Tente novamente.");

  const toggleChannel = (category: NotificationCategory, channel: NotificationChannel, value: boolean) =>
    updatePreferences({ categories: { [category]: { [channel]: value } } }, { onError: handleError });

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
        <div className={styles.wrapper}>
          <div className={styles.globalRow}>
            <div className={styles.info}>
              <h4 className={styles.title}>Receber notificações push</h4>
              <p className={styles.description}>
                Chave geral: desligada, nenhum aviso push é enviado a nenhum dos seus dispositivos.
              </p>
            </div>
            <MuiSwitchButton
              checked={preferences.pushEnabled}
              onChange={(event) =>
                updatePreferences({ pushEnabled: event.target.checked }, { onError: handleError })
              }
              activeGradient={'linear-gradient(135deg, #ef8a8a, #d10d0d)'}
              size="medium"
            />
          </div>

          <div className={styles.matrixHeader} aria-hidden>
            <span />
            {NOTIFICATION_CHANNELS.map((channel) => (
              <span key={channel} className={styles.channelLabel}>
                {NOTIFICATION_CHANNEL_LABELS[channel]}
              </span>
            ))}
          </div>

          {NOTIFICATION_CATEGORIES.map((category) => {
            const config = NOTIFICATION_CATEGORY_CONFIG[category];
            const state = preferences.categories[category];
            const support = NOTIFICATION_CATEGORY_CHANNEL_SUPPORT[category];
            const inAppRequired = NOTIFICATION_REQUIRED_IN_APP.includes(category);

            return (
              <div key={category} className={styles.row}>
                <div className={styles.info}>
                  <h4 className={styles.title}>{config.title}</h4>
                  <p className={styles.description}>{config.description}</p>
                </div>

                {NOTIFICATION_CHANNELS.map((channel) => {
                  // Push depende do in-app (toda push tem registro no app) e da chave geral.
                  const disabled =
                    !support[channel] ||
                    (channel === "inApp" && inAppRequired) ||
                    (channel === "push" && (!preferences.pushEnabled || !state.inApp));

                  return (
                    <div key={channel} className={styles.cell} data-label={NOTIFICATION_CHANNEL_LABELS[channel]}>
                      {support[channel] ? (
                        <DefaultCheckbox
                          checked={state[channel]}
                          onChange={(checked) => toggleChannel(category, channel, checked)}
                          disabled={disabled}
                          color={"#000"}
                          size={24}
                          ariaLabel={`${config.title} — ${NOTIFICATION_CHANNEL_LABELS[channel]}`}
                        />
                      ) : (
                        <span className={styles.unavailable}>—</span>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}
    </SettingsSectionComponent>
  );
};

export default NotificationMatrixSection;
