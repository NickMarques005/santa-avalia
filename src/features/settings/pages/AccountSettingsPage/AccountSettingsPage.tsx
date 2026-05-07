import SettingsMainContainer from "@/features/settings/components/SettingsMainContainer";
import { useUser } from "@/app/contexts/global/user/UserContext";
import SkeletonSection from "@/shared/components/feedback/skeleton/section/SkeletonSection";
import ChangeUsernameSection from "./components/ChangeUsernameSection";
import ChangeRoleSection from "./components/ChangeRoleSection";
import DeleteAccountSection from "./components/DeleteAccountSection";

const AccountSettingsPage = () => {
  const { user } = useUser();

  return (
    <SettingsMainContainer
      title="Conta"
      description="Gerencie configurações da sua conta."
    >
      {user ? (
        <>
          <ChangeUsernameSection user={user} />
          <ChangeRoleSection />
          <DeleteAccountSection />
        </>
      ) : (
        <SkeletonSection />
      )}
    </SettingsMainContainer>
  );
};

export default AccountSettingsPage;
