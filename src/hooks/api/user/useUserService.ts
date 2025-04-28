import { UserService } from '@resources/api/services/UserService';
import { Response } from '@/types/api/ResponseTypes';
import { UserData } from '@/types/user/UserTypes';
import { SetLoading } from '@/types/loading/LoadingTypes';
import { useRequest } from '../UseRequest';

export const UseUserService = (setLoading: SetLoading) => {
    const { HandleRequest } = useRequest();

    // Recupera os dados do usuário autenticado
    const performGetUserProfile = async (stopLoading?: boolean): Promise<Response<UserData>> => {
        return HandleRequest({
            serviceFunction: UserService.get_authenticated_user,
            setLoading,
            stopLoading
        });
    };

    return {
        performGetUserProfile
    };
};