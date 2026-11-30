import React from "react";
import { FormProvider } from "react-hook-form";
import {
  SETTINGS_VIEWS,
  SETTINGS_VIEW_METADATA,
  SettingsViewType,
} from "../../types/settings.view.types";
import { InternalNavigationProvider } from "@/app/contexts/navigation/InternalNavigationContext/InternalNavigationProvider";
import { useEditEventSettings } from "@/features/events/subfeatures/edit/contexts/EditEventSettingsContext";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { SettingsCollaborationProvider } from "@/features/events/subfeatures/edit/contexts/SettingsCollaborationContext";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import EventEditSettingsInnerContent from "./components/EventEditSettingsInnerContent";
import { useSettingsNavigationGuard } from "./hooks/useSettingsNavigationGuard";
import styles from "./EditEventSettingsPage.module.scss";

// Superfície completa (todos os grupos) de EventSettings — rota de edição do
// evento. O equivalente pro evento em andamento é CurrentEventLiveSettingsPage,
// que não reaproveita este componente: tem seu próprio
// EventLiveSettingsInnerContent com um subconjunto curado de grupos/campos.
const EditEventSettingsPage: React.FC = () => {
  const { methods, canManageSettings } = useEditEventSettings();
  const { confirmationProps } = useSettingsNavigationGuard();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;

  return (
    <SettingsCollaborationProvider eventId={eventId}>
      <FormProvider {...methods}>
        <InternalNavigationProvider<SettingsViewType>
          initialView={SETTINGS_VIEWS.GROUPS}
          viewMetadata={SETTINGS_VIEW_METADATA}
        >
          {!canManageSettings && (
            <div
              className={styles.infoWrapper}
            >
              <InfoMessage dismissible={false}
                variant="warning"
                title="Sem permissão"
                description="Você não tem permissão para gerenciar as configurações deste evento. Veja abaixo como elas estão configuradas atualmente."
              />
            </div>
          )}
          <EventEditSettingsInnerContent
            eventId={eventId}
            readOnly={!canManageSettings}
          />
        </InternalNavigationProvider>
      </FormProvider>
      <ConfirmationFloatingPanel {...confirmationProps} />
    </SettingsCollaborationProvider>
  );
};

export default EditEventSettingsPage;
