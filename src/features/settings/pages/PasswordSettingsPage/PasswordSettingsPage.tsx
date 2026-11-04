import SettingsMainContainer from "@/features/settings/components/SettingsMainContainer";
import ChangePasswordSection from "./components/ChangePasswordSection";
import AccountSecuritySection from "./components/AccountSecuritySection";

const PasswordSettingsLayout = () => {
  return (
    <SettingsMainContainer
      title="Senha e Segurança"
      description="Atualize sua senha e acompanhe como sua conta é acessada."
    >
      <ChangePasswordSection />
      <AccountSecuritySection />
    </SettingsMainContainer>
  );
};

export default PasswordSettingsLayout;
