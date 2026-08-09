import { Response } from '@/shared/types/api/response.types';
import { useRequestMutation } from '@/resources/api/useRequestMutation';
import { AUTH_ENDPOINTS } from '@/shared/constants/url/server/endpoints';
import { Response_ResendAccountVerification } from '@/shared/types/api/services/authService.types';

export function useResendVerificationEmail() {
  return useRequestMutation<Response<Response_ResendAccountVerification>, string>({
    requestConfig: (email) => ({
      endpoint: AUTH_ENDPOINTS.RESEND_VERIFICATION,
      method: 'POST',
      data: { email },
    }),
  });
}