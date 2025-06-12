
import { GenericErrorPage } from '@/features/error/pages/GenericErrorPage';
import { NotFoundErrorPage } from '@/features/error/pages/NotFoundPage';
import { RouteObject } from 'react-router-dom';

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