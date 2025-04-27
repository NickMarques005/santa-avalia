import { useRoutes } from 'react-router-dom';
import MainRoutes from './main/MainRoutes';     // Rotas da Seção Principal
import AuthRoutes from './auth/AuthRoutes';     // Rotas de Autenticação
import ErrorRoutes from './error/ErrorRoutes';
import AppRoutes from './app/AppRoutes';

const RootRoutes = () => {
    const routes = useRoutes([
        ...MainRoutes, 
        ...AuthRoutes, 
        ...AppRoutes,
        ...ErrorRoutes
    ]);
    return routes;
}

export default RootRoutes;