import { STORAGE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { UploadContext, UploadResponse } from "../../types/cloudinary.types";
import { Response } from "@/shared/types/api/response.types";
import { makeFileRequest } from "@/resources/api/MakeFileRequest";

/**
 * Envia uma imagem para o backend via makeFileRequest.
 * O backend faz upload no Cloudinary para santaavalia/temp/ e retorna { url, imageId }.
 *
 * Chamado diretamente por useImageHandling — que gerencia seu próprio estado de loading.
 * Para uso com estado React Query, prefira useUploadImage.api.ts.
 */
export const uploadImage = async (
  file: File,
  context: UploadContext,
): Promise<UploadResponse> => {
  console.log("[uploadImage] iniciando", {
    context,
    fileName: file.name,
    fileSize: file.size,
  });

  const formData = new FormData();
  formData.append("file", file);
  formData.append("context", context);

  const response = await makeFileRequest<Response<UploadResponse>>({
    endpoint: STORAGE_ENDPOINTS.UPLOAD_IMAGE,
    method: "POST",
    body: formData,
  });

  console.log("[uploadImage] concluído", {
    url: response.data?.url,
    imageId: response.data?.imageId,
  });
  return response.data!;
};
