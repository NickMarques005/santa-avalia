import SettingsMainContainer from "@/features/settings/components/SettingsMainContainer";
import Button from "@/shared/components/controls/toggle/button/Button";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { useUserSessionsView } from "./hooks/useUserSessionsView";
import UserSessionList from "./components/UserSessionList";
import UserSessionDetailsPanel from "./components/UserSessionDetailsPanel";
import UserSessionsSkeleton from "./components/UserSessionsSkeleton";
import styles from "./SessionsSettingsPage.module.scss";

const SessionsSettingsLayout = () => {
  const view = useUserSessionsView();

  return (
    <SettingsMainContainer
      title="Sessões Ativas"
      description="Veja e gerencie os dispositivos conectados à sua conta."
      actions={
        view.otherSessions.length > 0 && (
          <Button
            variant="outline"
            scheme="danger"
            size="md"
            loading={view.isRevokingOthers}
            onClick={view.handleRevokeOthers}
          >
            Encerrar outras sessões
          </Button>
        )
      }
    >
      {view.isLoading ? (
        <UserSessionsSkeleton />
      ) : view.isError ? (
        <div className={styles.error}>
          <InfoMessage dismissible={false}
            variant="error"
            title="Não foi possível carregar as sessões"
            description="Verifique sua conexão e tente novamente."
          />
          <Button variant="outline" scheme="neutral" size="md" onClick={() => view.refetch()}>
            Tentar novamente
          </Button>
        </div>
      ) : (
        <UserSessionList
          currentSession={view.currentSession}
          otherSessions={view.otherSessions}
          onDetails={view.openDetails}
          onRevoke={view.handleRevokeSession}
          disabled={view.isRevoking}
        />
      )}

      <UserSessionDetailsPanel
        session={view.selectedSession}
        onClose={view.closeDetails}
        onRevoke={view.handleRevokeSession}
        disabled={view.isRevoking}
        dismissible={!view.confirmationProps.isOpen}
      />
      <ConfirmationFloatingPanel {...view.confirmationProps} />
    </SettingsMainContainer>
  );
};

export default SessionsSettingsLayout;
