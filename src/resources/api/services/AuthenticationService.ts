import { Response } from '@/types/api/ResponseTypes';
import { Request_CheckUserAccountArgs, Request_CreateSessionArgs, Request_SignUpArgs, Request_SSOArgs } from '@/types/api/services/ServiceAuthTypes';
import { MakeRequest } from '../MakeRequest';

export const AuthenticationService = {
    // Checagem antes do login (verifica se a conta foi criada, verificada, etc.)
    check_user_account: async (args: Request_CheckUserAccountArgs): Promise<Response<any>> => {
        return MakeRequest('auth/check-user-account', 'GET', { credentials: args });
    },

    // Cadastro de novo usuário
    sign_up_user: async (args: Request_SignUpArgs): Promise<Response<any>> => {
        return MakeRequest('auth/sign-up-user', 'POST', { credentials: args });
    },

    // Criação da sessão (envia o idToken do Firebase)
    create_session: async (args: Request_CreateSessionArgs): Promise<Response<any>> => {
        return MakeRequest('auth/create-session', 'POST', args);
    },

    // Logout
    sign_out_user: async (): Promise<Response<any>> => {
        return MakeRequest('auth/sign-out-user', 'POST');
    },

    // SSO Login/Register
    single_sign_on: async (args: Request_SSOArgs): Promise<Response<any>> => {
        return MakeRequest('auth/sso', 'POST', args);
    },

    // Verificação de conta com token na query string
    verify_account_user: async (token: string): Promise<Response<any>> => {
        return MakeRequest(`auth/verify-account-user?token=${token}`, 'GET');
    },
};