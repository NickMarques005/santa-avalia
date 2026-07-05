import { useState, useCallback } from "react";
import { uploadImage } from "@/resources/cloudinary/storage/image/uploadImage";
import { deleteImage } from "@/resources/cloudinary/storage/image/deleteImage";
import { UploadContext } from "@/resources/cloudinary/types/cloudinary.types";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useLoading } from "@/shared/hooks/loading/useLoading";

interface UseImageHandlingOptions {
  // contexto do upload — define pasta definitiva e permissão no backend
  context: UploadContext;
  // url inicial da imagem já salva (ex: ao editar entidade existente)
  initialUrl?: string | null;
  // imageId inicial já salvo (ex: ao editar entidade existente)
  initialImageId?: string | null;
  // chamado após upload bem-sucedido — use para setar url e imageId no form/estado externo
  onImageUpload?: (url: string, imageId: string) => void;
  // chamado após remoção — use para limpar url e imageId no form/estado externo
  onImageRemove?: () => void;
  // validação customizada além das padrão (jpg/png/webp, 5MB)
  validate?: (file: File) => string | null;
  // tamanho máximo em bytes (padrão: 5MB)
  maxSizeBytes?: number;
}

interface UseImageHandlingReturn {
  previewUrl: string | null;
  imageId: string | null;
  uploading: boolean;
  removing: boolean;
  // conectar ao onChange do input file
  handleSelectImage: (e: React.ChangeEvent<HTMLInputElement>) => void;
  // remove a imagem atual e deleta do Cloudinary se for temporária
  handleRemoveImage: () => Promise<void>;
}

const DEFAULT_MAX_SIZE = 5 * 1024 * 1024; // 5MB
const DEFAULT_VALID_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const useImageHandling = ({
  context,
  initialUrl = null,
  initialImageId = null,
  onImageUpload,
  onImageRemove,
  validate,
  maxSizeBytes = DEFAULT_MAX_SIZE,
}: UseImageHandlingOptions): UseImageHandlingReturn => {
  const { error } = useRequestToast();
  const { loading: uploading, setLoading: setUploading } = useLoading(false);
  const { loading: removing, setLoading: setRemoving } = useLoading(false);

  const [previewUrl, setPreviewUrl] = useState<string | null>(initialUrl);
  const [imageId, setImageId] = useState<string | null>(initialImageId);

  // guarda o imageId anterior quando o usuário troca a imagem —
  // se a troca for confirmada no save, o backend deleta o anterior.
  // se cancelar, o frontend deleta o novo (ainda em temp/) via handleRemoveImage.
  const [previousImageId, setPreviousImageId] = useState<string | null>(null);

  const defaultValidate = useCallback(
    (file: File): string | null => {
      if (!DEFAULT_VALID_TYPES.includes(file.type))
        return "Apenas imagens JPG, PNG e WebP são permitidas.";
      if (file.size > maxSizeBytes)
        return `A imagem deve ter no máximo ${Math.round(maxSizeBytes / 1024 / 1024)}MB.`;
      return null;
    },
    [maxSizeBytes],
  );

  const handleUpload = useCallback(
    async (file: File) => {
      console.log("[useImageHandling] handleUpload chamado", {
        context,
        fileName: file.name,
      });

      const validationError = (validate ?? defaultValidate)(file);
      if (validationError) {
        console.warn("[useImageHandling] validação falhou:", validationError);
        error(validationError);
        return;
      }

      // mostra preview local imediatamente via blob URL — UX responsiva
      // sem esperar o upload terminar para o usuário ver a imagem
      const localPreview = URL.createObjectURL(file);
      console.log("[useImageHandling] preview local criado:", localPreview);
      setPreviewUrl(localPreview);

      try {
        setUploading(true);

        // preserva imageId atual antes de trocar para limpeza posterior
        setPreviousImageId(imageId);

        console.log("[useImageHandling] chamando uploadImage...");

        // backend faz o upload no Cloudinary e retorna url + imageId de temp/
        const { url, imageId: newImageId } = await uploadImage(file, context);

        console.log(
          "[useImageHandling] upload concluído, substituindo preview local pela url do Cloudinary",
          { url, newImageId },
        );

        // substitui o blob URL pelo URL definitivo do Cloudinary
        URL.revokeObjectURL(localPreview);
        setPreviewUrl(url);
        setImageId(newImageId);
        onImageUpload?.(url, newImageId);
      } catch (err) {
        console.error(`[useImageHandling] upload falhou (${context}):`, err);
        // reverte o preview se o upload falhar
        URL.revokeObjectURL(localPreview);
        setPreviewUrl(initialUrl);
        error("Erro ao fazer upload da imagem. Tente novamente.");
      } finally {
        setUploading(false);
      }
    },
    [
      context,
      imageId,
      initialUrl,
      validate,
      defaultValidate,
      onImageUpload,
      error,
      setUploading,
    ],
  );

  const handleSelectImage = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      // reseta o input para permitir selecionar o mesmo arquivo novamente
      e.target.value = "";
      console.log("[useImageHandling] arquivo selecionado:", {
        name: file.name,
        size: file.size,
        type: file.type,
      });
      void handleUpload(file);
    },
    [handleUpload],
  );

  const handleRemoveImage = useCallback(async () => {
    console.log("[useImageHandling] handleRemoveImage chamado", {
      imageId,
      previousImageId,
      initialImageId,
    });
    try {
      setRemoving(true);

      // deleta do Cloudinary apenas se for imagem temporária (não salva ainda no banco)
      // imagens já salvas (initialImageId) são deletadas pelo backend ao confirmar o save
      if (imageId && imageId !== initialImageId) {
        console.log("[useImageHandling] deletando imagem temporária:", imageId);
        await deleteImage(imageId);
      }

      // se havia um imageId anterior temporário pendente, limpa também
      if (previousImageId && previousImageId !== initialImageId) {
        console.log(
          "[useImageHandling] deletando imageId anterior temporário:",
          previousImageId,
        );
        await deleteImage(previousImageId);
      }

      setPreviewUrl(null);
      setImageId(null);
      setPreviousImageId(null);
      onImageRemove?.();
      console.log("[useImageHandling] imagem removida com sucesso");
    } catch (err) {
      console.error(`[useImageHandling] remove falhou (${context}):`, err);
      error("Erro ao remover a imagem.");
    } finally {
      setRemoving(false);
    }
  }, [
    context,
    imageId,
    initialImageId,
    previousImageId,
    onImageRemove,
    error,
    setRemoving,
  ]);

  return {
    previewUrl,
    imageId,
    uploading,
    removing,
    handleSelectImage,
    handleRemoveImage,
  };
};
