import SettingsMainContainer from "@/features/settings/components/SettingsMainContainer";
import AccessProviderSection from "../components/AccessProviderSection/component";

const LoginMethodsSettingsLayout = () => {

  return (
    <SettingsMainContainer
      title="Métodos de Login"
      description="Gerencie as formas disponíveis de login na sua conta."
    >
      <AccessProviderSection />
    </SettingsMainContainer>
  );
};

export default LoginMethodsSettingsLayout;