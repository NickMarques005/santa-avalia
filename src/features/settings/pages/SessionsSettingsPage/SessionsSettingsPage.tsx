import SettingsMainContainer from "@/features/settings/components/SettingsMainContainer";
import SkeletonStack from "@/shared/components/feedback/skeleton/stack/SkeletonStack";
import { useUserSessionsView } from "./hooks/useUserSessionsView";
import UserSessionList from "./components/UserSessionList";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const SessionsSettingsLayout = () => {
  const { sessions, handleDetails, sessionsLoading } = useUserSessionsView();
  const { isMobileLargeDown } = useResponsive();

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
          isMobile={isMobileLargeDown}
        />
      )}
    </SettingsMainContainer>
  );
};

export default SessionsSettingsLayout;
