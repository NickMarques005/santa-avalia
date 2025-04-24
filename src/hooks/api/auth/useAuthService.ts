import { AuthenticationService } from "../../../resources/api/services/AuthenticationService";
import { Response } from "../../../types/api/ResponseTypes";
import { Request_CheckUserAccountArgs, Request_CreateSessionArgs, Request_SignUpArgs, Request_SSOArgs } from "../../../types/api/services/ServiceAuthTypes";
import { SetLoading } from "../../../types/loading/LoadingTypes";
import { useRequest } from "../UseRequest";




export const UseAuthService = (setLoading: SetLoading) => {
    const { HandleRequest } = useRequest();

    // Etapa 1: Verifica se a conta existe e pode logar
    const performCheckUserAccount = async (
        args: Request_CheckUserAccountArgs
    ): Promise<Response<any>> => {
        return HandleRequest({
            serviceFunction: AuthenticationService.check_user_account,
            setLoading,
            params: [args],
        });
    };

    // Etapa 2: Cria sessão após login com Firebase
    const performCreateSession = async (
        args: Request_CreateSessionArgs
    ): Promise<Response<any>> => {
        return HandleRequest({
            serviceFunction: AuthenticationService.create_session,
            setLoading,
            params: [args],
        });
    };

    // Registro via e-mail e senha
    const performRegister = async (
        args: Request_SignUpArgs
    ): Promise<Response<any>> => {
        return HandleRequest({
            serviceFunction: AuthenticationService.sign_up_user,
            setLoading,
            params: [args],
        });
    };

    // Verificação de conta (token via query string)
    const performVerifyAccount = async (
        token: string
    ): Promise<Response<any>> => {
        return HandleRequest({
            serviceFunction: AuthenticationService.verify_account_user,
            setLoading,
            params: [token],
        });
    };

    // Login ou registro via Single Sign-On
    const performSingleSignOn = async (
        args: Request_SSOArgs
    ): Promise<Response<any>> => {
        return HandleRequest({
            serviceFunction: AuthenticationService.single_sign_on,
            setLoading,
            params: [args],
        });
    };

    // Logout
    const performLogout = async (): Promise<Response<any>> => {
        return HandleRequest({
            serviceFunction: AuthenticationService.sign_out_user,
            setLoading,
        });
    };

    return {
        performCheckUserAccount,
        performCreateSession,
        performRegister,
        performVerifyAccount,
        performSingleSignOn,
        performLogout,
    };
};