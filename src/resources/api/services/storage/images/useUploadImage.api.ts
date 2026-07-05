import { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import { useRequestFileMutation } from "@/resources/api/useRequestFileMutation";
import { STORAGE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import {
  UploadContext,
  UploadResponse,
} from "@/resources/cloudinary/types/cloudinary.types";
import { Response } from "@/shared/types/api/response.types";

interface UploadImageVars {
  file: File;
  context: UploadContext;
}

type Data = Response<UploadResponse>;

export default function useUploadImage(
  options?: Omit<
    UseMutationOptions<Data, DefaultRequestError, UploadImageVars>,
    "mutationFn"
  >,
): UseMutationResult<Data, DefaultRequestError, UploadImageVars> {
  return useRequestFileMutation<Data, DefaultRequestError, UploadImageVars>({
    requestConfig: ({ file, context }) => {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("context", context);

      return {
        endpoint: STORAGE_ENDPOINTS.UPLOAD_IMAGE,
        method: "POST",
        body: formData,
      };
    },
    ...options,
  });
}
