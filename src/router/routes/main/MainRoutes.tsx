import { RouteObject } from 'react-router-dom';
import MainPage from '@pages/main/MainPage';
import EventsPage from '@/pages/main/EventsPage';
import AboutPage from '@/pages/main/AboutPage';
import HelpPage from '@/pages/main/HelpPage';
import NotFoundErrorPage from '@/pages/error/NotFoundPage';
import MainPaths from '@/resources/paths/mainPaths';

const MainRoutes: RouteObject[] = [
    {
        path: MainPaths.ROOT,
        element: <MainPage />,
        errorElement: <NotFoundErrorPage/>
    },
    {
        path: MainPaths.EVENTS,
        element: <EventsPage />,
        errorElement: <NotFoundErrorPage/>
    },
    {
        path: MainPaths.ABOUT,
        element: <AboutPage/>,
        errorElement: <NotFoundErrorPage/>
    },
    {
        path: MainPaths.HELP,
        element: <HelpPage/>,
        errorElement: <NotFoundErrorPage/>
    }
];

export default MainRoutes;