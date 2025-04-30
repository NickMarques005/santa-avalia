import { AuthenticationService } from "@resources/api/services/AuthenticationService";
import { Response } from "@/types/api/ResponseTypes";
import { Request_CheckUserAccountArgs, Request_CreateSessionArgs, Request_SignUpArgs, Request_SSOArgs } from "@/types/api/services/ServiceAuthTypes";
import { SetLoading } from "@/types/loading/LoadingTypes";
import { useRequest } from "../UseRequest";

export const UseAuthService = (setLoading: SetLoading) => {
    const { HandleRequest } = useRequest();

    // Etapa 1: Verifica se a conta existe e pode logar
    const performCheckUserAccount = async (
        args: Request_CheckUserAccountArgs,
        stopLoading?: boolean
    ): Promise<Response<any>> => {
        return HandleRequest({
            serviceFunction: AuthenticationService.check_user_account,
            setLoading,
            params: [args],
            stopLoading
        });
    };

    // Etapa 2: Cria sessão após login com Firebase
    const performCreateSession = async (
        args: Request_CreateSessionArgs,
        stopLoading?: boolean
    ): Promise<Response<any>> => {
        return HandleRequest({
            serviceFunction: AuthenticationService.create_user_session,
            setLoading,
            params: [args],
            stopLoading
        });
    };

    // Registro via e-mail e senha
    const performRegister = async (
        args: Request_SignUpArgs
    ): Promise<Response<any>> => {
        return HandleRequest({
            serviceFunction: AuthenticationService.sign_up_user,
            setLoading,
            params: [args]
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

    const performResendAccountVerification = async (
        email: string
    ): Promise<Response<any>> => {
        return HandleRequest({
            serviceFunction: AuthenticationService.resend_user_account_verification,
            setLoading,
            params: [email],
        });
    };

    // SSO Registro
    const performSSOSignUp = async (args: Request_SSOArgs, stopLoading?: boolean): Promise<Response<any>> => {
        return HandleRequest({
            serviceFunction: AuthenticationService.sso_sign_up_user,
            setLoading,
            params: [args],
            stopLoading
        });
    };

    // SSO Login
    const performSSOSignIn = async (args: Request_SSOArgs, stopLoading?: boolean): Promise<Response<any>> => {
        return HandleRequest({
            serviceFunction: AuthenticationService.sso_sign_in_user,
            setLoading,
            params: [args],
            stopLoading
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
        performSSOSignIn,
        performSSOSignUp,
        performLogout,
        performResendAccountVerification
    };
};