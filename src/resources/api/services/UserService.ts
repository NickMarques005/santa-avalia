import { UserData } from '@/types/user/UserTypes';
import { MakeRequest } from '../MakeRequest';
import { Response } from '@/types/api/ResponseTypes';

export const UserService = {
    getAuthenticatedUser: async (): Promise<Response<UserData>> => {
        return MakeRequest({
            endpoint: 'user/profile', 
            method: 'GET'
        });
    },
};