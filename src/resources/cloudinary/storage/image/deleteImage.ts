import { makeFileRequest } from "@/resources/api/MakeFileRequest";
import { STORAGE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

/**
 * Solicita ao backend a exclusão de uma imagem do Cloudinary.
 * Idempotente — retorna sucesso mesmo se a imagem não existir.
 *
 * Chamado diretamente por useImageHandling.
 */
export const deleteImage = async (imageId: string): Promise<void> => {
  console.log("[deleteImage] deletando:", imageId);

  await makeFileRequest({
    endpoint: STORAGE_ENDPOINTS.DELETE_IMAGE,
    method: "DELETE",
    queryParams: { imageId },
  });

  console.log("[deleteImage] concluído:", imageId);
};
