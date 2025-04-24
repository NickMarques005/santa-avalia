import { useRoutes } from 'react-router-dom';
import mainRoutes from './main/MainRoutes';     // Rotas da Seção Principal
import authRoutes from './auth/AuthRoutes';     // Rotas de Autenticação
import errorRoutes from './error/ErrorRoutes';

const AppRoutes = () => {
    const routes = useRoutes([...mainRoutes, ...authRoutes, ...errorRoutes]);
    return routes;
}

export default AppRoutes;