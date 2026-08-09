
import { Request_SSOArgs } from '@/shared/types/api/services/authService.types';
import { useRequestMutation } from '@/resources/api/useRequestMutation';
import { AUTH_ENDPOINTS } from '@/shared/constants/url/server/endpoints';
import { Response } from '@/shared/types/api/response.types';

export const useSsoSignUpUser = () => {
  return useRequestMutation<Response<null>, Request_SSOArgs>({
    requestConfig: (args) => ({
      endpoint: AUTH_ENDPOINTS.SSO_SIGN_UP,
      method: 'POST',
      data: args,
    }),
  });
}

export function useSsoSignInUser() {
  return useRequestMutation<Response<null>, Request_SSOArgs>({
    requestConfig: (args) => ({
      endpoint: AUTH_ENDPOINTS.SSO_SIGN_IN,
      method: 'POST',
      data: args,
    }),
  });
}