import { createBrowserRouter } from 'react-router-dom';
import MainRoutes from './main/MainRoutes';
import ErrorRoutes from './error/ErrorRoutes';
import { useAuthRoutes } from './auth/AuthRoutes';

export const useRootRouter = () => {
    const authRoutes = useAuthRoutes();
    //const appRoutes = useAppRoutes();
    const mainRoutes = MainRoutes;
    const errorRoutes = ErrorRoutes;

    return createBrowserRouter([
        ...mainRoutes,
        ...authRoutes,
        //...appRoutes,
        //...errorRoutes,
    ]);
};
