import { Response } from '@/shared/types/api/response.types';
import { useRequestMutation } from '../../useRequestMutation';
import { AUTH_ENDPOINTS } from '@/shared/constants/url/server/endpoints';
import { Request_RequestPasswordResetArgs } from '@/shared/types/api/services/serviceAuth.types';

export function useRequestPasswordReset() {
  return useRequestMutation<Response<null>, Request_RequestPasswordResetArgs>({
    requestConfig: ({ email }) => ({
      endpoint: AUTH_ENDPOINTS.REQUEST_PASSWORD_RESET,
      method: 'POST',
      data: { email },
    }),
  });
}