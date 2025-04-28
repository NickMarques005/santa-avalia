import { UserData } from '@/types/user/UserTypes';
import { MakeRequest } from '../MakeRequest';
import { Response } from '@/types/api/ResponseTypes';

export const UserService = {
    get_authenticated_user: async (): Promise<Response<UserData>> => {
        return MakeRequest('user/profile', 'GET');
    },
};