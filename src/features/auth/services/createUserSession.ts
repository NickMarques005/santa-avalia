import { AUTH_ENDPOINTS } from '@/shared/constants/url/server/endpoints';
import { Request_CreateSessionArgs } from '@/shared/types/api/services/authService.types';
import { useRequestMutation } from '@/resources/api/useRequestMutation';
import { Response } from '@/shared/types/api/response.types';

export const useCreateUserSession = () => {
  return useRequestMutation<Response<null>, Request_CreateSessionArgs>({
    requestConfig: (args) => ({
      endpoint: AUTH_ENDPOINTS.CREATE_SESSION,
      method: 'POST',
      data: args,
    }),
  });
}