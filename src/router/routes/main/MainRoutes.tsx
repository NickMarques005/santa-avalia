import { RouteObject } from 'react-router-dom';
import MainPaths from '@/resources/paths/mainPaths';
import { MainStructure } from '@/pages/main/shared-page-structures/MainStructure';
import { MainPage } from '@/pages/main/MainPage';
import { EventsPage } from '@/pages/main/EventsPage';
import { AboutPage } from '@/pages/main/AboutPage';
import { HelpPage } from '@/pages/main/HelpPage';
import { NotFoundErrorPage } from '@/pages/error/NotFoundPage';

const MainRoutes: RouteObject[] = [
    {
        path: MainPaths.ROOT,
        element: <MainStructure />,
        errorElement: <NotFoundErrorPage />,
        children: [
            {
                index: true, // equivale a path: ''
                element: <MainPage />,
            },
            {
                path: MainPaths.EVENTS,
                element: <EventsPage />,
            },
            {
                path: MainPaths.ABOUT,
                element: <AboutPage />,
            },
            {
                path: MainPaths.HELP,
                element: <HelpPage />,
            },
        ],
    },
];

export default MainRoutes;
