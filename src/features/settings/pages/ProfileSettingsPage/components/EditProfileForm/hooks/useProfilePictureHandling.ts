import { useState } from "react";
import { uploadImage } from "@/resources/cloudinary/storage/image/uploadImage";
import { resizeProfilePicture } from "@/shared/utils/storage/images/resizeProfilePicture";
import { getImageFileExtensionFromMimeType } from "@/shared/utils/storage/file/getFileExtension";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useStorageImagesService } from "@/shared/hooks/api/storage/useStorageImagesService";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useLoading } from "@/shared/hooks/loading/useLoading";

export const useProfilePictureHandling = () => {
  const { user } = useUser();
  const { deleteTempImage } = useStorageImagesService();
  const { error } = useRequestToast();
  const { loading: uploading, setLoading: setUploading } = useLoading(false);
  const { loading: removing, setLoading: setRemoving } = useLoading(false);

  const [previewUrl, setPreviewUrl] = useState(user?.avatar || "");
  const [previewId, setPreviewId] = useState(user?.avatarId || null);

  const [previousUrl, setPreviousUrl] = useState<string | null>(null);
  const [previousId, setPreviousId] = useState<string | null>(null);

  const validateFile = (file: File): string | null => {
    const validTypes = ["image/jpeg", "image/png"];
    if (!validTypes.includes(file.type))
      return "Apenas imagens JPG e PNG são permitidas.";
    if (file.size > 5 * 1024 * 1024) return "A imagem deve ter no máximo 5MB.";
    return null;
  };

  const handleUploadImage = async (file: File) => {
    const validationError = validateFile(file);
    if (validationError) return error(validationError);

    try {
      setUploading(true);
      if (!user?.username) throw new Error("Usuário não possui username.");

      // Salva o preview atual antes de trocar
      setPreviousUrl(previewUrl);
      setPreviousId(previewId);

      // Redimensiona e renomeia
      const blob = await resizeProfilePicture(file, 500, 500);
      const extension = getImageFileExtensionFromMimeType(blob.type);
      const fileName = `${user.username.replace(
        /[^a-zA-Z0-9_-]/g,
        ""
      )}-profile.${extension}`;
      const resizedFile = new File([blob], fileName, { type: blob.type });

      const { url, publicId } = await uploadImage(resizedFile);
      setPreviewUrl(url);
      setPreviewId(publicId);
    } catch (err) {
      console.error("Erro no upload:", err);
      error("Erro ao fazer upload da imagem. Tente novamente.");
    } finally {
      setUploading(false);
    }
  };

  const handleSelectImageToUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    reset?: () => void
  ) => {
    const file = e.target.files?.[0];
    if (file) void handleUploadImage(file).finally(() => reset?.());
    else reset?.();
  };

  const resetImage = async () => {
    try {
      setRemoving(true);
      /*
      // Se o preview atual for o avatar do usuário (ou seja, já salvo)
      if (previewId && previewId === user?.avatarId) {
        await deleteProfilePicture.mutateAsync();
      }*/

      // Se for imagem temporária
      if (previewId && previewId !== user?.avatarId) {
        await deleteTempImage.mutateAsync(previewId);
      }

      // Volta para imagem anterior, se existir
      if (previousUrl && previousId) {
        setPreviewUrl(previousUrl);
        setPreviewId(previousId);
        setPreviousUrl(null);
        setPreviousId(null);
      } else {
        setPreviewUrl("");
        setPreviewId(null);
      }
    } catch (err) {
      console.error("Erro ao resetar imagem:", err);
      error("Erro ao remover a imagem.");
    } finally {
      setRemoving(false);
    }
  };

  const clearTempAndPreviousIds = async (finalAvatarId?: string | null) => {
  try {
    // Se a imagem anterior for diferente da final (foi substituída)
    if (previousId && previousId !== finalAvatarId) {
      await deleteTempImage.mutateAsync(previousId);
    }

    // 📦 Caso especial: o usuário removeu a imagem sem colocar uma nova no lugar
    const isAvatarRemoved =
      !previewId && // preview vazio (imagem atual foi removida)
      !finalAvatarId && // nenhum id novo foi salvo
      !!user?.avatarId; // mas havia uma imagem anteriormente

    if (isAvatarRemoved && user.avatarId) {
      await deleteTempImage.mutateAsync(user?.avatarId);
    }

    setPreviousUrl(null);
    setPreviousId(null);
  } catch (err) {
    console.error("Erro ao limpar imagens antigas:", err);
    error("Erro ao limpar imagens anteriores do perfil.");
  }
};

  return {
    previewUrl,
    previewId,
    uploading,
    removing,
    handleSelectImageToUpload,
    resetImage,
    clearTempAndPreviousIds,
  };
};
