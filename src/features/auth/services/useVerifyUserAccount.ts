import { Response } from '@/shared/types/api/response.types';
import { useRequestMutation } from '@/resources/api/useRequestMutation';
import { AUTH_ENDPOINTS } from '@/shared/constants/url/server/endpoints';

export function useVerifyAccountUser() {
  return useRequestMutation<Response<null>, string>({
    requestConfig: (token) => ({
      endpoint: AUTH_ENDPOINTS.VERIFY_ACCOUNT,
      method: 'GET',
      queryParams: { token },
    }),
  });
}