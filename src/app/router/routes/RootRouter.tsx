import { createBrowserRouter } from 'react-router-dom';
import MainRoutes from './main/MainRoutes';

export const useRootRouter = () => {
    //const authRoutes = useAuthRoutes();
    //const appRoutes = useAppRoutes();
    const mainRoutes = MainRoutes;
    //const errorRoutes = ErrorRoutes;

    return createBrowserRouter([
        ...mainRoutes,
        //...authRoutes,
        //...appRoutes,
        //...errorRoutes,
    ]);
};
