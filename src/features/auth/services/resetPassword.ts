import { Response } from '@/shared/types/api/response.types';
import { useRequestMutation } from '@/resources/api/useRequestMutation';
import { AUTH_ENDPOINTS } from '@/shared/constants/url/server/endpoints';
import { Request_ChangePasswordArgs } from '@/shared/types/api/services/authService.types';

export function useResetPassword() {
  return useRequestMutation<Response<null>, Request_ChangePasswordArgs>({
    requestConfig: ({ token, newPassword }) => ({
      endpoint: AUTH_ENDPOINTS.CHANGE_PASSWORD,
      method: 'POST',
      data: { token, newPassword },
    }),
  });
}