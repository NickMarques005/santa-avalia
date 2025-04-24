import { useNavigate, useLocation } from "react-router-dom";

export const useAuthNavigation = () => {
    const authRoutes = {
        sign_in_route: "/entrar",
        sign_up_route: "/criar-conta"
    };

    const navigate = useNavigate();

    const navigateToSignIn = () => {
        navigate(authRoutes.sign_in_route, { replace: true });
    }

    const navigateToSignUp = () => {
        navigate(authRoutes.sign_up_route, { replace: true });
    }

    return {
        navigateToSignIn,
        navigateToSignUp
    };
}