import { Navigate, RouteObject } from 'react-router-dom';
import RolePage from '@pages/authentication/RolePage';
import ProtectedAuthRoutes from './ProtectedAuthRoutes';
import SignInPage from '@/pages/authentication/SignInPage';
import SignUpPage from '@/pages/authentication/SignUpPage';
import AccountVerifiedPage from '@/pages/authentication/verify-account/AccountVerifiedPage/index';
import VerifyAccountPage from '@/pages/authentication/verify-account/VerifyAccountPage/index';
import AuthPaths from '@/resources/paths/authPaths';


const AuthRoutes: RouteObject[] = [
    // Rota de escolha de papéis do usuário (avaliador, gerente ou admin)
    {
        path: AuthPaths.ROLE_SELECTION,
        element: <RolePage />,
    },
    // Redirecionamentos da rota "quem-é-você"
    {
        path: "/auth/quem-e-voce",
        element: <Navigate to={AuthPaths.ROLE_SELECTION} replace />,
    },
    {
        path: "/auth/quem-é-voce",
        element: <Navigate to={AuthPaths.ROLE_SELECTION} replace />,
    },
    {
        path: "/auth/quem-e-você",
        element: <Navigate to={AuthPaths.ROLE_SELECTION} replace />,
    },
    // Rota de Login
    {
        path: AuthPaths.SIGNIN,
        element: (
            <ProtectedAuthRoutes>
                <SignInPage />
            </ProtectedAuthRoutes>
        ),
    },
    // Rota de Cadastro
    {
        path: AuthPaths.SIGNUP,
        element: (
            <ProtectedAuthRoutes>
                <SignUpPage />
            </ProtectedAuthRoutes>
        ),
    },
    {
        path: AuthPaths.VERIFY_ACCOUNT,
        element: <VerifyAccountPage/>
    },
    {
        path: AuthPaths.VERIFY_ACCOUNT_SUCCESS,
        element: <AccountVerifiedPage/>
    }
];

export default AuthRoutes;