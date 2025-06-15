import { RouteObject } from 'react-router-dom';
import MainPaths from '@/resources/paths/mainPaths';
import { MainStructure } from '@/features/main/components/MainStructure';
import { NotFoundErrorPage } from '@/features/error/pages/NotFoundPage';
import { MainPage } from '@/features/main/pages/MainPage';
import { EventsPage } from '@/features/main/pages/EventsPage';
import { AboutPage } from '@/features/main/pages/AboutPage';
import { HelpPage } from '@/features/main/pages/HelpPage';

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
