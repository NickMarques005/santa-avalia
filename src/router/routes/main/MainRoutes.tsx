import { RouteObject } from 'react-router-dom';
import MainPage from '@pages/main/MainPage';
import EventsPage from '@/pages/main/EventsPage';
import AboutPage from '@/pages/main/AboutPage';
import HelpPage from '@/pages/main/HelpPage';

const MainRoutes: RouteObject[] = [
    {
        path: "/",
        element: <MainPage />,
    },
    {
        path: "/eventos",
        element: <EventsPage />,
    },
    {
        path: "/sobre",
        element: <AboutPage/>
    },
    {
        path: "/ajuda",
        element: <HelpPage/>
    }
];

export default MainRoutes;