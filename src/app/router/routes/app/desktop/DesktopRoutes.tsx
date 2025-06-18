import { Navigate, RouteObject } from "react-router-dom";

import { DesktopPaths } from "@/resources/paths/app/desktopPaths";
import PendingEventsPage from "@/features/desktop/sub-features/dashboard/pages/PendingEventsPage/page";
import DesktopPageStructure from "@/features/desktop/components/DesktopStructure/component";
import ManageUsersPage from "@/features/desktop/sub-features/administration/pages/ManageUsersPage";
import ProtectedUserRouteWrapper from "../../protected/ProtectedUserRouteWrapper";
import OverviewPage from "@/features/desktop/sub-features/dashboard/pages/OverviewPage";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import MyEventsPage from "@/features/desktop/sub-features/events/pages/MyEventsPage";
import MyEvaluationsPage from "@/features/desktop/sub-features/events/pages/MyEvaluationsPage";
import FormsPage from "@/features/desktop/sub-features/events/pages/FormsPage";
import ImportantNoticesPage from "@/features/desktop/sub-features/notifications/pages/ImportantNoticesPage";

const useDesktopRoutes = (): RouteObject[] => {

    return [
        {
            path: DesktopPaths.ROOT.replace("/", ""),
            element: <DesktopPageStructure />,
            errorElement: <NotFoundErrorPage />,
            children: [
                {
                    index: true,
                    element: (
                        <Navigate
                            to={DesktopPaths.DASHBOARD_OVERVIEW.replace(
                                `${DesktopPaths.ROOT}/`,
                                ""
                            )}
                            replace
                        />
                    ),
                },
                {
                    path: DesktopPaths.DASHBOARD_OVERVIEW.replace(
                        `${DesktopPaths.ROOT}/`,
                        ""
                    ),
                    element: (
                        <ProtectedUserRouteWrapper requiredRoles={["administrador", "gerente", "avaliador"]}>
                            <OverviewPage />
                        </ProtectedUserRouteWrapper>
                    ),
                },
                {
                    path: DesktopPaths.DASHBOARD_PENDING_EVENTS.replace(
                        `${DesktopPaths.ROOT}/`,
                        ""
                    ),
                    element: (
                        <ProtectedUserRouteWrapper requiredRoles={["administrador", "gerente", "avaliador"]}>
                            <PendingEventsPage />
                        </ProtectedUserRouteWrapper>
                    ),
                },
                {
                    path: DesktopPaths.EVENTS_MY_EVENTS.replace(
                        `${DesktopPaths.ROOT}/`,
                        ""
                    ),
                    element: (
                        <ProtectedUserRouteWrapper requiredRoles={["administrador", "gerente", "avaliador"]}>
                            <MyEventsPage />
                        </ProtectedUserRouteWrapper>
                    ),
                },
                {
                    path: DesktopPaths.EVENTS_MY_EVALUATIONS.replace(
                        `${DesktopPaths.ROOT}/`,
                        ""
                    ),
                    element: (
                        <ProtectedUserRouteWrapper requiredRoles={["administrador", "gerente", "avaliador"]}>
                            <MyEvaluationsPage />
                        </ProtectedUserRouteWrapper>
                    ),
                },
                {
                    path: DesktopPaths.EVENTS_FORMS.replace(
                        `${DesktopPaths.ROOT}/`,
                        ""
                    ),
                    element: (
                        <ProtectedUserRouteWrapper requiredRoles={["administrador", "gerente"]}>
                            <FormsPage />
                        </ProtectedUserRouteWrapper>
                    ),
                },
                {
                    path: DesktopPaths.NOTIFICATIONS_IMPORTANT_NOTICES.replace(
                        `${DesktopPaths.ROOT}/`,
                        ""
                    ),
                    element: (
                        <ProtectedUserRouteWrapper requiredRoles={["administrador", "gerente", "avaliador"]}>
                            <ImportantNoticesPage />
                        </ProtectedUserRouteWrapper>
                    ),
                },
                {
                    path: DesktopPaths.ADMIN_MANAGE_USERS.replace(
                        `${DesktopPaths.ROOT}/`,
                        ""
                    ),
                    element: (
                        <ProtectedUserRouteWrapper requiredRoles={["administrador"]}>
                            <ManageUsersPage />
                        </ProtectedUserRouteWrapper>
                    ),
                },
            ],
        },
    ];
};

export default useDesktopRoutes;
