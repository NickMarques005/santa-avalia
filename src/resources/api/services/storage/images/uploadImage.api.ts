import { makeFileRequest } from "@/resources/api/MakeFileRequest";
import { STORAGE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { UploadContext, UploadResponse } from "@/resources/cloudinary/types/cloudinary.types";
import { Response } from "@/shared/types/api/response.types";

/**
 * Variante em função pura de `useUploadImage` — chamável de fora de
 * componentes React (ex.: dentro da store Zustand do form builder, que não
 * pode usar hooks). Mesmo endpoint/body, sem o wrapper de `useMutation`.
 */
export async function uploadImageApi(
  file: File,
  context: UploadContext,
): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("context", context);

  const res = await makeFileRequest<Response<UploadResponse>>({
    endpoint: STORAGE_ENDPOINTS.UPLOAD_IMAGE,
    method: "POST",
    body: formData,
  });

  if (!res.data) {
    throw new Error(res.error || res.message || "Falha ao subir imagem");
  }
  return res.data;
}
