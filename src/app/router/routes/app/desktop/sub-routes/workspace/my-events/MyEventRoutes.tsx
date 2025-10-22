import { Outlet, RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";
import MyEventsPage from "@/features/desktop/sub-features/workspace/my-events/pages/MyEventsPage";

const MyEventRoutes: RouteObject[] = [
    {
        path: CompleteDesktopPaths.WORKSPACE_MY_EVENTS,
        element: (
            <ProtectedUserRoleRouteWrapper requiredRoles={["avaliador", "administrador", "gerente"]}>
                <Outlet />
            </ProtectedUserRoleRouteWrapper>
        ),
        children: [
            { index: true, element: <MyEventsPage /> },     // Rota de "Meus Eventos"
        ],
    },
];

export default MyEventRoutes;