import { useAuthNavigation } from "@/shared/hooks/navigation/nav-types/useAuthNavigation";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { useResponsive } from "@/shared/hooks/ui/useResponsive";

export const useResetPasswordLayoutHandling = () => {
    /**Navegação*/
    const { hardNavigateToMainRoot } = useMainNavigation();
    const { hardNavigateToSignIn } = useAuthNavigation();

    /**Responsividade*/
    const { isBetween } = useResponsive();
    const isMobile = isBetween("mobileSmall", "tabletSmall");

    return {
        hardNavigateToSignIn,
        hardNavigateToMainRoot,
        isMobile
    }
}