import { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import { useRequestFileMutation } from "@/resources/api/useRequestFileMutation";
import { STORAGE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { Response } from "@/shared/types/api/response.types";

// imageId = publicId do Cloudinary (ex: santaavalia/temp/abc123)
type DeleteImageVars = string;
type Data = Response<null>;

export default function useDeleteImage(
  options?: Omit<
    UseMutationOptions<Data, DefaultRequestError, DeleteImageVars>,
    "mutationFn"
  >,
): UseMutationResult<Data, DefaultRequestError, DeleteImageVars> {
  return useRequestFileMutation<Data, DefaultRequestError, DeleteImageVars>({
    requestConfig: (imageId) => ({
      endpoint: STORAGE_ENDPOINTS.DELETE_IMAGE,
      method: "DELETE",
      // sem body — imageId vai como query param
      queryParams: { imageId },
    }),
    ...options,
  });
}
