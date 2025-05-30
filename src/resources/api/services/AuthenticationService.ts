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
            endpoint: 'auth/check-user-account',
            method: 'POST',
            data: { credentials: args },
        });
    },

    signUpUser: (args: Request_SignUpArgs): Promise<Response<any>> => {
        return MakeRequest({
            endpoint: 'auth/sign-up-user',
            method: 'POST',
            data: { credentials: args },
        });
    },

    createUserSession: (args: Request_CreateSessionArgs): Promise<Response<any>> => {
        return MakeRequest({
            endpoint: 'auth/create-user-session',
            method: 'POST',
            data: args,
        });
    },

    signOutUser: (): Promise<Response<any>> => {
        return MakeRequest({
            endpoint: 'auth/sign-out-user',
            method: 'POST',
        });
    },

    ssoSignUpUser: (args: Request_SSOArgs): Promise<Response<any>> => {
        return MakeRequest({
            endpoint: 'auth/single-sign-on/sign-up',
            method: 'POST',
            data: args,
        });
    },

    ssoSignInUser: (args: Request_SSOArgs): Promise<Response<any>> => {
        return MakeRequest({
            endpoint: 'auth/single-sign-on/login',
            method: 'POST',
            data: args,
        });
    },

    verifyAccountUser: (token: string): Promise<Response<any>> => {
        return MakeRequest({
            endpoint: 'auth/verify-user-account',
            method: 'GET',
            queryParams: { token },
        });
    },

    resendUserAccountVerification: (email: string): Promise<Response<any>> => {
        return MakeRequest({
            endpoint: 'auth/resend-user-account-verification',
            method: 'POST',
            data: { email },
        });
    },
};
