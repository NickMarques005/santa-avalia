import { RouteObject } from 'react-router-dom';
import OverviewPage from '@/pages/app/desktop/dashboard/OverviewPage';
import PendingEventsPage from '@/pages/app/desktop/dashboard/PendingEventsPage';
import MyEventsPage from '@/pages/app/desktop/events/MyEventsPage';
import DesktopPageStructure from '@/pages/app/desktop/_shared-page-structures/DesktopStructure';
import MyEvaluationsPage from '@/pages/app/desktop/events/MyEvaluationsPage';
import FormsPage from '@/pages/app/desktop/events/FormsPage';
import ImportantNoticesPage from '@/pages/app/desktop/notifications/ImportantNoticesPage';
import ManageUsersPage from '@/pages/app/desktop/administration/ManageUsersPage';



const desktopRoutes: RouteObject[] = [
    {
        path: "/desktop",
        element: <DesktopPageStructure />,
        children: [
            {
                path: "dashboard/visao-geral",
                element: <OverviewPage />,
            },
            {
                path: "dashboard/eventos-pendentes",
                element: <PendingEventsPage />,
            },
            {
                path: "eventos/meus-eventos",
                element: <MyEventsPage />,
            },
            {
                path: "eventos/minhas-avaliacoes",
                element: <MyEvaluationsPage />,
            },
            {
                path: "eventos/formularios",
                element: <FormsPage />,
            },
            {
                path: "notificacoes/avisos-importantes",
                element: <ImportantNoticesPage />,
            },
            {
                path: "admin/gerenciar-usuarios",
                element: <ManageUsersPage />,
            }
        ]
    }
];

export default desktopRoutes;