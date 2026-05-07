import { useState, useCallback } from "react";
import {
  InlineImageData,
  ImageDimensions,
} from "@/shared/types/image/inline-image.types";
import { UIHorizontalAlignment } from "@/shared/types/ui/placement.types";

interface UseInlineImageArgs {
  initialData?: Partial<InlineImageData>;
  onImageChange?: (data: InlineImageData | null) => void;
}

interface UseInlineImageReturn {
  imageData: InlineImageData | null;
  isLoading: boolean;
  error: string | null;
  uploadImage: (file: File) => Promise<void>;
  updateAlignment: (alignment: UIHorizontalAlignment) => void;
  updateWidth: (width: number) => void;
  updateCaption: (caption: string) => void;
  removeImage: () => void;
}

export const useInlineImage = ({
  initialData,
  onImageChange,
}: UseInlineImageArgs = {}): UseInlineImageReturn => {
  const [imageData, setImageData] = useState<InlineImageData | null>(
    initialData
      ? {
          url: initialData.url || "",
          alignment: initialData.alignment || "start",
          width: initialData.width || 500,
          caption: initialData.caption,
          dimensions: initialData.dimensions,
          alt: initialData.alt,
        }
      : null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getImageDimensions = useCallback(
    (url: string): Promise<ImageDimensions> => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          resolve({
            width: img.naturalWidth,
            height: img.naturalHeight,
            aspectRatio: img.naturalWidth / img.naturalHeight,
          });
        };
        img.onerror = () => {
          reject(new Error("Falha ao carregar imagem"));
        };
        img.src = url;
      });
    },
    []
  );

  const validateImageFile = (file: File): boolean => {
    const maxSize = 10 * 1024 * 1024;
    const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Formato não suportado. Use JPG, PNG, GIF ou WebP");
      return false;
    }

    if (file.size > maxSize) {
      setError("Arquivo muito grande. Tamanho máximo: 10MB");
      return false;
    }

    return true;
  };

  const uploadImage = useCallback(
    async (file: File) => {
      setError(null);

      if (!validateImageFile(file)) {
        return;
      }

      setIsLoading(true);

      try {
        const reader = new FileReader();

        reader.onloadend = async () => {
          const url = reader.result as string;

          try {
            const dimensions = await getImageDimensions(url);

            // Define largura inicial (70% da largura original ou 500px, o que for menor)
            const initialWidth = Math.min(dimensions.width * 0.7, 500);

            const newImageData: InlineImageData = {
              url,
              alignment: imageData?.alignment || "start",
              width: Math.round(initialWidth),
              caption: imageData?.caption,
              dimensions,
              alt: file.name.replace(/\.[^/.]+$/, ""),
            };

            setImageData(newImageData);
            onImageChange?.(newImageData);
          } catch (err) {
            setError("Erro ao processar imagem");
            console.warn(err);
          } finally {
            setIsLoading(false);
          }
        };

        reader.onerror = () => {
          setError("Erro ao ler arquivo");
          setIsLoading(false);
        };

        reader.readAsDataURL(file);
      } catch (err) {
        setError("Erro ao fazer upload da imagem");
        console.warn(err);
        setIsLoading(false);
      }
    },
    [imageData, onImageChange, getImageDimensions]
  );

  const updateAlignment = useCallback(
    (alignment: UIHorizontalAlignment) => {
      if (!imageData) return;

      const updated = { ...imageData, alignment };
      setImageData(updated);
      onImageChange?.(updated);
    },
    [imageData, onImageChange]
  );

  const updateWidth = useCallback(
    (width: number) => {
      if (!imageData) return;

      const updated = { ...imageData, width: Math.round(width) };
      setImageData(updated);
      onImageChange?.(updated);
    },
    [imageData, onImageChange]
  );

  const updateCaption = useCallback(
    (caption: string) => {
      if (!imageData) return;

      const updated = { ...imageData, caption };
      setImageData(updated);
      onImageChange?.(updated);
    },
    [imageData, onImageChange]
  );

  const removeImage = useCallback(() => {
    setImageData(null);
    setError(null);
    onImageChange?.(null);
  }, [onImageChange]);

  return {
    imageData,
    isLoading,
    error,
    uploadImage,
    updateAlignment,
    updateWidth,
    updateCaption,
    removeImage,
  };
};
