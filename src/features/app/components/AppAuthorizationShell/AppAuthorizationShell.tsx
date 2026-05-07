import { useUser } from "@/app/contexts/global/user/UserContext";
import { useEffect } from "react";
import WaitPage from "@/features/wait/pages/WaitPage";
import { Outlet } from "react-router-dom";
import { useAuthAppNavigation } from "@/shared/hooks/navigation/nav-types/useAuthAppNavigation";
import AuthSessionHandler from "@/app/router/route-components/AuthSessionHandler";

const AppAuthorizationShell = () => {
    const { user, userLoading, verifySessionUser } = useUser();
    const { hardNavigateToSignIn } = useAuthAppNavigation();

    const handleUserVerificationOnApp = async () => {
        if (!user) {
            const result = await verifySessionUser();
            if (!result?.success) {
                hardNavigateToSignIn();
            }
        }
    }

    useEffect(() => {
        handleUserVerificationOnApp();
    }, [user]);

    if (userLoading || !user) {
        return <WaitPage />;
    }

    return (
        <>
            {/* Componente de gerenciamento de sessão */}
            <AuthSessionHandler />
            <Outlet />
        </>
    );
};

export default AppAuthorizationShell;
