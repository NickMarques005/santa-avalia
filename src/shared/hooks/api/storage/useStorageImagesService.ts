import { useDeleteTempImage } from "@/resources/api/services/storage/images";

export const useStorageImagesService = () => {
  const deleteTempImage = useDeleteTempImage();

  return {
    deleteTempImage,
  };
};