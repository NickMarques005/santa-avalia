import { Navigate, RouteObject } from 'react-router-dom';
import RolePage from '@pages/authentication/RolePage';
import ProtectedAuthRoutes from './ProtectedAuthRoutes';
import SignInPage from '@/pages/authentication/SignInPage';
import SignUpPage from '@/pages/authentication/SignUpPage';
import AccountVerifiedPage from '@/pages/authentication/verify-account/AccountVerifiedPage/index';
import VerifyAccountPage from '@/pages/authentication/verify-account/VerifyAccountPage/index';


const authRoutes: RouteObject[] = [
    // Rota de escolha de papéis do usuário (avaliador, gerente ou admin)
    {
        path: "/auth/quem-é-você",
        element: <RolePage />,
    },
    // Redirecionamentos da rota "quem-é-você"
    {
        path: "/auth/quem-e-voce",
        element: <Navigate to="/auth/quem-é-você" replace />,
    },
    {
        path: "/auth/quem-é-voce",
        element: <Navigate to="/auth/quem-é-você" replace />,
    },
    {
        path: "/auth/quem-e-você",
        element: <Navigate to="/auth/quem-é-você" replace />,
    },
    // Rota de Login
    {
        path: "/auth/entrar",
        element: (
            <ProtectedAuthRoutes>
                <SignInPage />
            </ProtectedAuthRoutes>
        ),
    },
    // Rota de Cadastro
    {
        path: "/auth/criar-conta",
        element: (
            <ProtectedAuthRoutes>
                <SignUpPage />
            </ProtectedAuthRoutes>
        ),
    },
    {
        path: "/auth/verificar-conta",
        element: <VerifyAccountPage/>
    },
    {
        path: "/auth/verificar-conta/sucesso",
        element: <AccountVerifiedPage/>
    }
];

export default authRoutes;