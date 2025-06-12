import AppPaths from "@/resources/paths/appPaths";
import { Navigate, Outlet, RouteObject } from "react-router-dom";
import SettingsRoutes from "./settings/SettingsRoutes";
import EvaluationRoutes from "./evaluations/EvaluationsRoutes";
import FormBuilderRoutes from "./form-builder/FormBuilderRoutes";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import useDesktopRoutes from "./desktop/DesktopRoutes";

export const useAppRoutes = (): RouteObject[] => {
    const desktopRoutes = useDesktopRoutes();

    return [
        {
            path: AppPaths.ROOT,
            element: <Outlet />,
            errorElement: <NotFoundErrorPage />,
            children: [
                { index: true, element: <Navigate to={AppPaths.DESKTOP} replace /> },
                ...desktopRoutes,
                ...FormBuilderRoutes,
                ...EvaluationRoutes,
                ...SettingsRoutes,
            ],
        },
    ];
};
