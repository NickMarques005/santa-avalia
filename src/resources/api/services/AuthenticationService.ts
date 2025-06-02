import { Response } from '@/types/api/ResponseTypes';
import {
    Request_CheckUserAccountArgs,
    Request_CreateSessionArgs,
    Request_SignUpArgs,
    Request_SSOArgs,
} from '@/types/api/services/ServiceAuthTypes';
import { MakeRequest } from '../MakeRequest';

export const AuthenticationService = {
    checkUserAccount: (args: Request_CheckUserAccountArgs): Promise<Response<any>> => {
        return MakeRequest({
            endpoint: 'auth/check-account',
            method: 'POST',
            data: { credentials: args },
        });
    },

    signUpUser: (args: Request_SignUpArgs): Promise<Response<any>> => {
        return MakeRequest({
            endpoint: 'auth/sign-up',
            method: 'POST',
            data: { credentials: args },
        });
    },

    createUserSession: (args: Request_CreateSessionArgs): Promise<Response<any>> => {
        return MakeRequest({
            endpoint: 'auth/session',
            method: 'POST',
            data: args,
        });
    },

    signOutUser: (): Promise<Response<any>> => {
        return MakeRequest({
            endpoint: 'auth/sign-out',
            method: 'POST',
        });
    },

    ssoSignUpUser: (args: Request_SSOArgs): Promise<Response<any>> => {
        return MakeRequest({
            endpoint: 'auth/sso/sign-up',
            method: 'POST',
            data: args,
        });
    },

    ssoSignInUser: (args: Request_SSOArgs): Promise<Response<any>> => {
        return MakeRequest({
            endpoint: 'auth/sso/sign-in',
            method: 'POST',
            data: args,
        });
    },

    verifyAccountUser: (token: string): Promise<Response<any>> => {
        return MakeRequest({
            endpoint: 'auth/verify-account',
            method: 'GET',
            queryParams: { token },
        });
    },

    resendUserAccountVerification: (email: string): Promise<Response<any>> => {
        return MakeRequest({
            endpoint: 'auth/resend-verification',
            method: 'POST',
            data: { email },
        });
    },
};
