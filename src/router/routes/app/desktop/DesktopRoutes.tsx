import { Navigate, RouteObject } from 'react-router-dom';
import OverviewPage from '@/pages/app/desktop/dashboard/OverviewPage';
import PendingEventsPage from '@/pages/app/desktop/dashboard/PendingEventsPage';
import MyEventsPage from '@/pages/app/desktop/events/MyEventsPage';
import DesktopPageStructure from '@/pages/app/desktop/_shared-page-structures/DesktopStructure';
import MyEvaluationsPage from '@/pages/app/desktop/events/MyEvaluationsPage';
import FormsPage from '@/pages/app/desktop/events/FormsPage';
import ImportantNoticesPage from '@/pages/app/desktop/notifications/ImportantNoticesPage';
import ManageUsersPage from '@/pages/app/desktop/administration/ManageUsersPage';
import { DesktopPaths } from '@/resources/paths/app/desktopPaths';



const DesktopRoutes: RouteObject[] = [
    {
        path: DesktopPaths.ROOT.replace("/", ""),
        element: <DesktopPageStructure />,
        children: [
            {
                index: true,
                element: <Navigate to={DesktopPaths.DASHBOARD_OVERVIEW.replace(`${DesktopPaths.ROOT}/`, "")} replace />
            },
            {
                path: DesktopPaths.DASHBOARD_OVERVIEW.replace(`${DesktopPaths.ROOT}/`, ""),
                element: <OverviewPage />,
            },
            {
                path: DesktopPaths.DASHBOARD_PENDING_EVENTS.replace(`${DesktopPaths.ROOT}/`, ""),
                element: <PendingEventsPage />,
            },
            {
                path: DesktopPaths.EVENTS_MY_EVENTS.replace(`${DesktopPaths.ROOT}/`, ""),
                element: <MyEventsPage />,
            },
            {
                path: DesktopPaths.EVENTS_MY_EVALUATIONS.replace(`${DesktopPaths.ROOT}/`, ""),
                element: <MyEvaluationsPage />,
            },
            {
                path: DesktopPaths.EVENTS_FORMS.replace(`${DesktopPaths.ROOT}/`, ""),
                element: <FormsPage />,
            },
            {
                path: DesktopPaths.NOTIFICATIONS_IMPORTANT_NOTICES.replace(`${DesktopPaths.ROOT}/`, ""),
                element: <ImportantNoticesPage />,
            },
            {
                path: DesktopPaths.ADMIN_MANAGE_USERS.replace(`${DesktopPaths.ROOT}/`, ""),
                element: <ManageUsersPage />,
            }
        ]
    }
];

export default DesktopRoutes;