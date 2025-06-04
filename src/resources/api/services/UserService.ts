import { UserData } from '@/types/user/user';
import { MakeRequest } from '../MakeRequest';
import { Response } from '@/types/api/response';

export const UserService = {
    getAuthenticatedUser: async (): Promise<Response<UserData>> => {
        return MakeRequest({
            endpoint: 'user/me', 
            method: 'GET'
        });
    },
};