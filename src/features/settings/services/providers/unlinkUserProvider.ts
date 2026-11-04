import { useRequestMutation } from '@/resources/api/useRequestMutation';
import { SETTINGS_ENDPOINTS } from '@/shared/constants/url/server/endpoints';
import { ProviderId } from '@/shared/types/auth/authProvider.types';
import { Response } from '@/shared/types/api/response.types';

export const useUnlinkUserProvider = () => {
  return useRequestMutation<Response<null>, { providerId: ProviderId }>({
    requestConfig: (data) => ({
      endpoint: SETTINGS_ENDPOINTS.UNLINK_PROVIDER,
      method: 'POST',
      data,
    }),
  });
};
