import SettingsMainContainer from "@/features/settings/components/SettingsMainContainer";
import { useUser } from "@/app/contexts/global/user/UserContext";
import ChangeUsernameSection from "../components/ChangeUsernameSection/component";
import DeleteAccountSection from "../components/DeleteAccountSection/component";
import ChangeRoleSection from "../components/ChangeRoleSection/component";
import SkeletonSection from "@/shared/components/skeleton/section/SkeletonSection";

const AccountSettingsLayout = () => {
    const { user } = useUser();

    return (
        <SettingsMainContainer
            title="Conta"
            description="Gerencie configurações da sua conta."
        >
            {
                user ?
                    (
                        <>
                            <ChangeUsernameSection user={user} />
                            <ChangeRoleSection />
                            <DeleteAccountSection />
                        </>
                    )
                    : <SkeletonSection/>
            }
        </SettingsMainContainer>
    );
};

export default AccountSettingsLayout;
