import { FC } from "react";
import SettingsSectionContainer from "@/features/settings/components/SettingsSectionContainer/component";
import SettingsSectionHeader from "@/features/settings/components/SettingsSectionContainer/components/SettingsSectionHeader";
import AccessProviderGrid from "./components/AccessProviderGrid/component";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useLinkProviderHandler } from "./hooks/useLinkProviderHandler";
import { useLoginMethods } from "@/app/contexts/global/user/LoginMethodsContext";
import SkeletonStack from "@/shared/components/skeleton/stack/SkeletonStack";

const AccessProviderSection: FC = () => {

    const {
        linkedProviders,
        isProcessing,
    } = useLoginMethods();

    const { handleLinkByProvider,
        handleUnlinkProvider,
        isProviderLoading
    } = useLinkProviderHandler();

    const { user } = useUser();

    return (
        <SettingsSectionContainer>
            <SettingsSectionHeader
                title="Provedores de Acesso"
                description="Conecte ou desconecte provedores de autenticação compatíveis com o seu e-mail, como Google ou Microsoft."
            />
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
