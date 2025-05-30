import { UserService } from '@resources/api/services/UserService';
import { useRequest } from '../UseRequest';

export const useUserService = () => {
    const { handleRequest, loading } = useRequest();

    // Recupera os dados do usuário autenticado
    const performGetUserProfile = () =>
        handleRequest(() => UserService.getAuthenticatedUser());
    ;

    return {
        performGetUserProfile,
        loading
    };
};