import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { STORAGE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { Response } from "@/shared/types/api/response.types";

/**
 * Mutação para deletar imagem temporária no Cloudinary a partir do `publicId`
 */
export const useDeleteTempImage = () => {
  return useRequestMutation<Response<null>, string>({
    requestConfig: (publicId) => ({
      endpoint: STORAGE_ENDPOINTS.DELETE_TEMP_IMAGE,
      method: "DELETE",
      queryParams: { publicId },
    }),
  });
};
