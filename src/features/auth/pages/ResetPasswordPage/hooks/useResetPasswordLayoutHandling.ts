import { useAuthAppNavigation } from "@/shared/hooks/navigation/nav-types/useAuthAppNavigation";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

export const useResetPasswordLayoutHandling = () => {
    /**Navegação*/
    const { hardNavigateToMainRoot } = useMainNavigation();
    const { hardNavigateToSignIn } = useAuthAppNavigation();

    /**Responsividade*/
    const { isBetween } = useResponsive();
    const isMobile = isBetween("mobileSmall", "tabletSmall");

    return {
        hardNavigateToSignIn,
        hardNavigateToMainRoot,
        isMobile
    }
}