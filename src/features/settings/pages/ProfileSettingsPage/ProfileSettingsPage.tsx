import SettingsMainContainer from "@/features/settings/components/SettingsMainContainer";
import { useUser } from "@/app/contexts/global/user/UserContext";
import SkeletonSection from "@/shared/components/feedback/skeleton/section/SkeletonSection";
import EditProfileForm from "./components/EditProfileForm";

const ProfileSettingsPage = () => {

  const { user } = useUser();

  return (
    <SettingsMainContainer
      title="Perfil público"
      description="Essas informações podem ser exibidas publicamente na plataforma."
    >
      {
        user ?
        <EditProfileForm
          user={user}
        /> : <SkeletonSection/>
      }
    </SettingsMainContainer>
  );
};

export default ProfileSettingsPage;