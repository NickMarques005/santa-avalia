
import { Request_CheckUserAccountArgs } from '@/shared/types/api/services/authService.types';
import { useRequestMutation } from '@/resources/api/useRequestMutation';
import { AUTH_ENDPOINTS } from '@/shared/constants/url/server/endpoints';
import { Response } from '@/shared/types/api/response.types';

export const useCheckUserAccount = () => {
  return useRequestMutation<Response<null>, Request_CheckUserAccountArgs>({
    requestConfig: (args) => ({
      endpoint: AUTH_ENDPOINTS.CHECK_ACCOUNT,
      method: 'POST',
      data: { credentials: args },
    }),
  });
}