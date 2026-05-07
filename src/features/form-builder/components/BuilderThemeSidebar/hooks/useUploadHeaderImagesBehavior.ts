import { useRef } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";

export const useUploadFormHeaderImagesBehavior = () => {
  const bannerInputRef = useRef<HTMLInputElement>(null);
  const imageRefInputRef = useRef<HTMLInputElement>(null);

  const header = useFormBuilderStore((s) => s.formData?.header);
  const updateHeaderBanner = useFormBuilderStore((s) => s.updateHeaderBanner);
  const updateHeaderImageReference = useFormBuilderStore(
    (s) => s.updateHeaderImageReference
  );

  const handleBannerClick = () => {
    bannerInputRef.current?.click();
  };

  const handleImageRefClick = () => {
    imageRefInputRef.current?.click();
  };

  const handleBannerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validação de tipo
    if (!file.type.startsWith("image/")) {
      alert("Por favor, selecione apenas imagens");
      return;
    }

    // Validação de tamanho (5MB)
    const maxSizeMB = 5;
    if (file.size > maxSizeMB * 1024 * 1024) {
      alert(`A imagem deve ter no máximo ${maxSizeMB}MB`);
      return;
    }

    // TODO: Implementar upload real para servidor
    // Por enquanto, usar URL temporária
    const imageUrl = URL.createObjectURL(file);
    updateHeaderBanner(imageUrl);

    // Limpar input para permitir upload da mesma imagem novamente
    if (bannerInputRef.current) {
      bannerInputRef.current.value = "";
    }
  };

  const handleImageRefUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validação de tipo
    if (!file.type.startsWith("image/")) {
      alert("Por favor, selecione apenas imagens");
      return;
    }

    // Validação de tamanho (5MB)
    const maxSizeMB = 5;
    if (file.size > maxSizeMB * 1024 * 1024) {
      alert(`A imagem deve ter no máximo ${maxSizeMB}MB`);
      return;
    }

    // TODO: Implementar upload real para servidor
    const imageUrl = URL.createObjectURL(file);
    updateHeaderImageReference(imageUrl);

    // Limpar input
    if (imageRefInputRef.current) {
      imageRefInputRef.current.value = "";
    }
  };

  const handleRemoveBanner = () => {
    updateHeaderBanner(undefined);
  };

  const handleRemoveImageRef = () => {
    updateHeaderImageReference(undefined);
  };

  return {
    bannerInputRef,
    imageRefInputRef,
    header,
    handleBannerClick,
    handleImageRefClick,
    handleBannerUpload,
    handleImageRefUpload,
    handleRemoveBanner,
    handleRemoveImageRef,
  };
};
