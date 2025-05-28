import { createBrowserRouter } from 'react-router-dom';
import MainRoutes from './main/MainRoutes';
import ErrorRoutes from './error/ErrorRoutes';
import { useAuthRoutes } from './auth/AuthRoutes';
import { useAppRoutes } from './app/AppRoutes';

export const useRootRouter = () => {
    const authRoutes = useAuthRoutes();
    const appRoutes = useAppRoutes(); // Se também for hook, chama
    const mainRoutes = MainRoutes;
    const errorRoutes = ErrorRoutes;

    return createBrowserRouter([
        ...mainRoutes,
        ...authRoutes,
        ...appRoutes,
        ...errorRoutes,
    ]);
};
