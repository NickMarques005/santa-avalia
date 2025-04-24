import { useRoutes } from 'react-router-dom';
import mainRoutes from './main/MainRoutes';     // Rotas da Seção Principal
import authRoutes from './auth/AuthRoutes';     // Rotas de Autenticação

const AppRoutes = () => {
    const routes = useRoutes([...mainRoutes, ...authRoutes]);
    return routes;
}

export default AppRoutes;