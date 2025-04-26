import { useRoutes } from 'react-router-dom';
import mainRoutes from './main/MainRoutes';     // Rotas da Seção Principal
import authRoutes from './auth/AuthRoutes';     // Rotas de Autenticação
import errorRoutes from './error/ErrorRoutes';
import desktopRoutes from './desktop/DesktopRoutes';

const AppRoutes = () => {
    const routes = useRoutes([
        ...mainRoutes, 
        ...authRoutes, 
        ...desktopRoutes,
        ...errorRoutes
    ]);
    return routes;
}

export default AppRoutes;