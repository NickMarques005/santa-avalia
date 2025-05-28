import { Navigate, RouteObject } from "react-router-dom";

import OverviewPage from "@/pages/app/desktop/dashboard/OverviewPage";
import PendingEventsPage from "@/pages/app/desktop/dashboard/PendingEventsPage";
import MyEventsPage from "@/pages/app/desktop/events/MyEventsPage";
import DesktopPageStructure from "@/pages/app/desktop/_shared-page-structures/DesktopStructure";
import MyEvaluationsPage from "@/pages/app/desktop/events/MyEvaluationsPage";
import FormsPage from "@/pages/app/desktop/events/FormsPage";
import ImportantNoticesPage from "@/pages/app/desktop/notifications/ImportantNoticesPage";
import ManageUsersPage from "@/pages/app/desktop/administration/ManageUsersPage";

import NotFoundErrorPage from "@/pages/error/NotFoundPage";
import { DesktopPaths } from "@/resources/paths/app/desktopPaths";
import ProtectedUserRouteWrapper from "../../protected/ProtectedUserRouteWrapper";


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
