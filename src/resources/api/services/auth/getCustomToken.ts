import { useRequestQuery } from '@/resources/api/useRequestQuery';
import { AUTH_ENDPOINTS } from '@/shared/constants/url/server/endpoints';
import { Response } from '@/shared/types/api/response.types';

export const useGetCustomToken = () => {
  return useRequestQuery<Response<{ customToken: string }>>(
    ['getCustomToken'],
    {
      endpoint: AUTH_ENDPOINTS.GET_CUSTOM_TOKEN,
      method: 'GET',
    },
    {
      enabled: false, // não dispara automaticamente
      retry: 1,
    }
  );
};