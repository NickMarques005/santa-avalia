
import { AUTH_ENDPOINTS } from '@/shared/constants/url/server/endpoints';
import { Request_SignUpArgs } from '@/shared/types/api/services/authService.types';
import { useRequestMutation } from '@/resources/api/useRequestMutation';
import { Response } from '@/shared/types/api/response.types';

export const useSignUpUser = () => {
  return useRequestMutation<Response<null>, Request_SignUpArgs>({
    requestConfig: (args) => ({
      endpoint: AUTH_ENDPOINTS.SIGN_UP,
      method: 'POST',
      data: { credentials: args },
    }),
  });
}