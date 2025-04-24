import { RouteObject } from 'react-router-dom';
import MainPage from '@pages/main/MainPage';

const mainRoutes: RouteObject[] = [
    {
        path: "/",
        element: <MainPage />,
    },
];

export default mainRoutes;