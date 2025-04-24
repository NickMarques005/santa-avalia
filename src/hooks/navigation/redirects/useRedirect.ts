import { useLocation, useNavigate } from "react-router-dom";

export const useRedirect = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from?.pathname || "/";

    const redirectToPreviousRoute = () => {
        navigate(from, { replace: true });
    };

    const redirectTo = (path: string) => {
        navigate(path);
    };

    return {
        redirectToPreviousRoute,
        redirectTo
    }
}