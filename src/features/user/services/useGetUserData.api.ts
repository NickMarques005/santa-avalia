import { UserData } from "@/features/user/types/user.types";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { USER_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { Response } from "@/shared/types/api/response.types";

export const useGetUserData = () => {
  return useRequestQuery<Response<UserData>>(
    ['user', 'me'],
    {
      endpoint: USER_ENDPOINTS.GET_USER_DATA,
      method: 'GET',
    },
    {
      enabled: false, // impede execução automática
      retry: 2,
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5,
    }
  );
};