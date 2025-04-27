import GenericErrorPage from '@/pages/error/GenericErrorPage/index';
import NotFoundErrorPage from '@/pages/error/NotFoundPage/index';
import { Navigate, RouteObject } from 'react-router-dom';

const ErrorRoutes: RouteObject[] = [
    // Rota de erro genérico
    {
        path: "/erro",
        element: <GenericErrorPage />,
    },
    {
        path: "/não-encontrado",
        element: <NotFoundErrorPage />,
    },
];

export default ErrorRoutes;