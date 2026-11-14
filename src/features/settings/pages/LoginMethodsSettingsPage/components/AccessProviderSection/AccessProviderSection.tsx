import { FC } from "react";
import SettingsSectionContainer from "@/features/settings/components/SettingsSectionContainer/SettingsSectionContainer";
import SettingsSectionHeader from "@/features/settings/components/SettingsSectionContainer/components/SettingsSectionHeader";
import AccessProviderGrid from "./components/AccessProviderGrid/AccessProviderGrid";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useLinkProviderHandler } from "./hooks/useLinkProviderHandler";
import { useLoginMethods } from "@/app/contexts/global/user/LoginMethodsContext";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import SkeletonStack from "@/shared/components/feedback/skeleton/stack/SkeletonStack";

const AccessProviderSection: FC = () => {
  const { linkedProviders, isProcessing } = useLoginMethods();

  const { handleLinkByProvider, handleUnlinkProvider, isProviderLoading } =
    useLinkProviderHandler();

  const { user } = useUser();

  return (
    <SettingsSectionContainer>
      <SettingsSectionHeader
        title="Provedores de Acesso"
        description="Conecte ou desconecte provedores de autenticação compatíveis com o seu e-mail, como Google ou Microsoft."
      />
      {!isProcessing && user && linkedProviders.length === 1 && (
        <InfoMessage dismissible={false}
          variant="warning"
          title="Apenas um método de login"
          description="Este é o seu único método de login e ele não pode ser removido. Conecte outro provedor para poder trocar ou desconectar este."
        />
      )}
      {isProcessing || !user ? (
        <SkeletonStack height={"80px"} />
      ) : (
        <AccessProviderGrid
          linkedProviders={linkedProviders}
          onLink={handleLinkByProvider}
          onUnlink={handleUnlinkProvider}
          isProcessing={isProcessing}
          isProviderLoading={isProviderLoading}
        />
      )}
    </SettingsSectionContainer>
  );
};

export default AccessProviderSection;
