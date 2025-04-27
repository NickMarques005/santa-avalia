import AppPaths from "@/resources/paths/appPaths";
import { Navigate, Outlet, RouteObject } from "react-router-dom";
import DesktopRoutes from "./desktop/DesktopRoutes";
import SettingsRoutes from "./settings/SettingsRoutes";
import EvaluationRoutes from "./evaluations/EvaluationsRoutes";
import FormBuilderRoutes from "./form-builder/FormBuilderRoutes";

const AppRoutes: RouteObject[] = [
    {
        path: AppPaths.ROOT,
        element: <Outlet />,
        children: [
            { index: true, element: <Navigate to={AppPaths.DESKTOP} replace /> },
            ...DesktopRoutes,
            ...FormBuilderRoutes,
            ...EvaluationRoutes,
            ...SettingsRoutes,
        ]
    }
];

export default AppRoutes;
