import { AuthenticationService } from '@/resources/api/services/AuthenticationService';

import {
    Request_CheckUserAccountArgs,
    Request_CreateSessionArgs,
    Request_SignUpArgs,
    Request_SSOArgs,
} from '@/types/api/services/ServiceAuthTypes';
import { useRequest } from '../UseRequest';

export const useAuthService = () => {
    const { handleRequest, loading } = useRequest();

    const performCheckUserAccount = (args: Request_CheckUserAccountArgs) =>
        handleRequest(() => AuthenticationService.checkUserAccount(args));

    const performCreateSession = (args: Request_CreateSessionArgs) =>
        handleRequest(() => AuthenticationService.createUserSession(args));

    const performSignUpUser = (args: Request_SignUpArgs) =>
        handleRequest(() => AuthenticationService.signUpUser(args));

    const performVerifyAccount = (token: string) =>
        handleRequest(() => AuthenticationService.verifyAccountUser(token));

    const performResendAccountVerification = (email: string) =>
        handleRequest(() => AuthenticationService.resendUserAccountVerification(email));

    const performSsoSignUp = (args: Request_SSOArgs) =>
        handleRequest(() => AuthenticationService.ssoSignUpUser(args));

    const performSsoSignIn = (args: Request_SSOArgs) =>
        handleRequest(() => AuthenticationService.ssoSignInUser(args));

    const performSignOutUser = () =>
        handleRequest(() => AuthenticationService.signOutUser());

    return {
        performCheckUserAccount,
        performCreateSession,
        performSignUpUser,
        performVerifyAccount,
        performResendAccountVerification,
        performSsoSignUp,
        performSsoSignIn,
        performSignOutUser,
        loading,
    };
};
