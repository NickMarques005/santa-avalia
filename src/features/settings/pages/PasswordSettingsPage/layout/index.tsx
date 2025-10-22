import SettingsMainContainer from "@/features/settings/components/SettingsMainContainer";
import ChangePasswordSection from "../components/ChangePasswordSection/component";

const PasswordSettingsLayout = () => {
  return (
    <SettingsMainContainer
      title="Senha"
      description="Atualize sua senha para manter sua conta segura."
    >
        <ChangePasswordSection/>
    </SettingsMainContainer>
  );
};

export default PasswordSettingsLayout;