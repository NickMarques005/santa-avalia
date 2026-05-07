import SettingsMainContainer from "@/features/settings/components/SettingsMainContainer";
import SkeletonStack from "@/shared/components/feedback/skeleton/stack/SkeletonStack";
import { useUserSessionsView } from "./hooks/useUserSessionsView";
import UserSessionList from "./components/UserSessionList";

const SessionsSettingsLayout = () => {
  const { sessions, handleDetails, sessionsLoading } = useUserSessionsView();

  return (
    <SettingsMainContainer
      title="Sessões Ativas"
      description="Veja e gerencie os dispositivos conectados à sua conta."
    >
      {sessionsLoading ? (
        <SkeletonStack lines={2} height={"128px"} />
      ) : (
        <UserSessionList
          sessions={sessions ?? []} // passa lista real (ou vazia caso nula)
          onSessionDetails={handleDetails}
        />
      )}
    </SettingsMainContainer>
  );
};

export default SessionsSettingsLayout;
