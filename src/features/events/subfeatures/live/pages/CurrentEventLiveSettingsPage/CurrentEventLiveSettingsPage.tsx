import React from "react";
import { FormProvider } from "react-hook-form";
import {
  SETTINGS_VIEWS,
  SETTINGS_VIEW_METADATA,
  SettingsViewType,
} from "@/features/events/subfeatures/edit/types/settings.view.types";
import { InternalNavigationProvider } from "@/app/contexts/navigation/InternalNavigationContext/InternalNavigationProvider";
import { CurrentEditEventProvider } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import {
  EditEventSettingsProvider,
  useEditEventSettings,
} from "@/features/events/subfeatures/edit/contexts/EditEventSettingsContext";
import { SettingsCollaborationProvider } from "@/features/events/subfeatures/edit/contexts/SettingsCollaborationContext";
import { useSettingsNavigationGuard } from "@/features/events/subfeatures/edit/pages/EditEventSettingsPage/hooks/useSettingsNavigationGuard";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { CollaborationEnabledProvider } from "@/shared/hooks/collaboration/CollaborationEnabledContext";
import { isPresenceEnabled } from "@/features/events/helpers/presenceSetting.helper";
import EventLiveSettingsInnerContent from "./components/EventLiveSettingsInnerContent";
import styles from "./CurrentEventLiveSettingsPage.module.scss";

// Subconjunto curado de EventSettings pro evento em andamento (ver
// EventLiveSettingsInnerContent/liveSettingsVisibleGroups.ts) — mesma
// composição de EditEventSettingsPage (form/colaboração/navegação/guard de
// saída com alterações não salvas), só troca a superfície renderada.
const CurrentEventLiveSettingsContent: React.FC = () => {
  const { methods, canManageSettings } = useEditEventSettings();
  const { confirmationProps } = useSettingsNavigationGuard();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;

  // Esta página é do evento em andamento: a presença de "quem está nas configurações" segue a flag do live.
  return (
    <CollaborationEnabledProvider value={isPresenceEnabled(currentEvent?.event?.settings, "live")}>
    <SettingsCollaborationProvider eventId={eventId}>
      <FormProvider {...methods}>
        <InternalNavigationProvider<SettingsViewType>
          initialView={SETTINGS_VIEWS.GROUPS}
          viewMetadata={SETTINGS_VIEW_METADATA}
        >
          {!canManageSettings && (
            <div className={styles.infoWrapper}>
              <InfoMessage dismissible={false}
                variant="warning"
                title="Sem permissão"
                description="Você não tem permissão para gerenciar as configurações deste evento. Veja abaixo como elas estão configuradas atualmente."
              />
            </div>
          )}
          <EventLiveSettingsInnerContent
            eventId={eventId}
            readOnly={!canManageSettings}
          />
        </InternalNavigationProvider>
      </FormProvider>
      <ConfirmationFloatingPanel {...confirmationProps} />
    </SettingsCollaborationProvider>
    </CollaborationEnabledProvider>
  );
};

const CurrentEventLiveSettingsPage: React.FC = () => (
  <CurrentEditEventProvider>
    <EditEventSettingsProvider>
      <CurrentEventLiveSettingsContent />
    </EditEventSettingsProvider>
  </CurrentEditEventProvider>
);

export default CurrentEventLiveSettingsPage;
