
import { Request_CheckUserAccountArgs } from '@/shared/types/api/services/serviceAuth.types';
import { useRequestMutation } from '../../useRequestMutation';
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