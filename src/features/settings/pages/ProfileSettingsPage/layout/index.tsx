import SettingsMainContainer from "@/features/settings/components/SettingsMainContainer";
import EditProfileForm from "../components/EditProfileForm/component";
import { useUser } from "@/app/contexts/global/user/UserContext";
import SkeletonSection from "@/shared/components/skeleton/section/SkeletonSection";

const ProfileSettingsLayout = () => {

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

export default ProfileSettingsLayout;
