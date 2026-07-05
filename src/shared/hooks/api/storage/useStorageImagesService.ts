import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  UploadContext,
  UploadResponse,
} from "@/resources/cloudinary/types/cloudinary.types";
import useUploadImage from "@/resources/api/services/storage/images/useUploadImage.api";
import useDeleteImage from "@/resources/api/services/storage/images/useDeleteImage.api";

/**
 * Hook de serviço para operações de storage com estado React Query.
 *
 * Use quando precisar de isPending/error expostos para o componente.
 * useImageHandling usa uploadImage/deleteImage diretamente pois
 * gerencia seu próprio estado de loading.
 */
export const useStorageService = () => {
  const qc = useQueryClient();

  const uploadMutation = useUploadImage({
    onSuccess() {
      // sem invalidação — upload não afeta queries existentes
    },
  });

  const deleteMutation = useDeleteImage({
    onSuccess() {
      // sem invalidação — delete de temp não afeta queries existentes
    },
  });

  const upload = useCallback(
    async (file: File, context: UploadContext): Promise<UploadResponse> => {
      const response = await uploadMutation.mutateAsync({ file, context });
      return response.data!;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const deleteImg = useCallback(
    async (imageId: string): Promise<void> => {
      await deleteMutation.mutateAsync(imageId);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  return {
    upload,
    isUploading: uploadMutation.isPending,
    uploadError: uploadMutation.error,

    deleteImage: deleteImg,
    isDeleting: deleteMutation.isPending,
    deleteError: deleteMutation.error,
  };
};
