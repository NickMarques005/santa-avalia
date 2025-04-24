import { Navigate, RouteObject } from 'react-router-dom';
import RolePage from '@pages/authentication/RolePage';
import ProtectedAuthRoutes from './ProtectedAuthRoutes';
import SignInPage from '@/pages/authentication/SignInPage';
import SignUpPage from '@/pages/authentication/SignUpPage';
import AccountVerifiedPage from '@/pages/authentication/AccountVerifiedPage/index';
import VerifyAccountPage from '@/pages/authentication/VerifyAccountPage/index';


const authRoutes: RouteObject[] = [
    // Rota de escolha de papéis do usuário (avaliador, gerente ou admin)
    {
        path: "/quem-é-você",
        element: <RolePage />,
    },
    // Redirecionamentos da rota "quem-é-você"
    {
        path: "/quem-e-voce",
        element: <Navigate to="/quem-é-você" replace />,
    },
    {
        path: "/quem-é-voce",
        element: <Navigate to="/quem-é-você" replace />,
    },
    {
        path: "/quem-e-você",
        element: <Navigate to="/quem-é-você" replace />,
    },
    // Rota de Login
    {
        path: "/entrar",
        element: (
            <ProtectedAuthRoutes>
                <SignInPage />
            </ProtectedAuthRoutes>
        ),
    },
    // Rota de Cadastro
    {
        path: "/criar-conta",
        element: (
            <ProtectedAuthRoutes>
                <SignUpPage />
            </ProtectedAuthRoutes>
        ),
    },
    {
        path: "/verificar-conta",
        element: <VerifyAccountPage/>
    },
    {
        path: "/verificar-conta/sucesso",
        element: <AccountVerifiedPage/>
    }
];

export default authRoutes;