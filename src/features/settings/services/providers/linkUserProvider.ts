import { useRequestMutation } from '@/resources/api/useRequestMutation';
import { SETTINGS_ENDPOINTS } from '@/shared/constants/url/server/endpoints';
import { Response } from '@/shared/types/api/response.types';

export const useLinkUserProvider = () => {
  return useRequestMutation<Response<null>, { idToken: string }>({
    requestConfig: (data) => ({
      endpoint: SETTINGS_ENDPOINTS.LINK_PROVIDER,
      method: 'POST',
      data,
    }),
  });
};