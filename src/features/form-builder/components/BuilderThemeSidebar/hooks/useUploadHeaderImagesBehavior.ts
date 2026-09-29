import { useEffect, useRef } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { useImageHandling } from "@/shared/hooks/ui/image/useImageHandling";

export const useUploadFormHeaderImagesBehavior = () => {
  const bannerInputRef = useRef<HTMLInputElement>(null);
  const imageRefInputRef = useRef<HTMLInputElement>(null);

  const header = useFormBuilderStore((s) => s.formData?.header);
  const updateHeaderBanner = useFormBuilderStore((s) => s.updateHeaderBanner);
  const updateHeaderImageReference = useFormBuilderStore(
    (s) => s.updateHeaderImageReference
  );

  const banner = useImageHandling({
    context: "form-banner",
    initialUrl: header?.bannerUrl ?? null,
    initialImageId: header?.bannerImageId ?? null,
    onImageUpload: (url, imageId) => updateHeaderBanner(url, imageId),
    onImageRemove: () => updateHeaderBanner(undefined, undefined),
  });

  const imageRef = useImageHandling({
    context: "form-reference",
    initialUrl: header?.imageReferenceUrl ?? null,
    initialImageId: header?.imageReferenceImageId ?? null,
    onImageUpload: (url, imageId) => updateHeaderImageReference(url, imageId),
    onImageRemove: () => updateHeaderImageReference(undefined, undefined),
  });

  // A sidebar do tema é montada uma vez por sessão do builder — não remonta
  // a cada troca de header. Sem isto, o hook não reflete um `header` vindo
  // de fora (undo/redo, ou o `loadForm` inicial populando assincronamente
  // após o primeiro render). Compara contra o próprio estado do hook pra
  // não entrar em loop com o `onImageUpload`/`onImageRemove` acima.
  useEffect(() => {
    const url = header?.bannerUrl ?? null;
    const imageId = header?.bannerImageId ?? null;
    if (url !== banner.previewUrl || imageId !== banner.imageId) {
      banner.reset(url, imageId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [header?.bannerUrl, header?.bannerImageId]);

  useEffect(() => {
    const url = header?.imageReferenceUrl ?? null;
    const imageId = header?.imageReferenceImageId ?? null;
    if (url !== imageRef.previewUrl || imageId !== imageRef.imageId) {
      imageRef.reset(url, imageId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [header?.imageReferenceUrl, header?.imageReferenceImageId]);

  const handleBannerClick = () => {
    if (banner.uploading || banner.removing) return;
    bannerInputRef.current?.click();
  };

  const handleImageRefClick = () => {
    if (imageRef.uploading || imageRef.removing) return;
    imageRefInputRef.current?.click();
  };

  const handleRemoveBanner = () => {
    if (banner.uploading || banner.removing) return;
    void banner.handleRemoveImage();
  };

  const handleRemoveImageRef = () => {
    if (imageRef.uploading || imageRef.removing) return;
    void imageRef.handleRemoveImage();
  };

  return {
    bannerInputRef,
    imageRefInputRef,
    header,
    bannerUploading: banner.uploading,
    imageRefUploading: imageRef.uploading,
    handleBannerClick,
    handleImageRefClick,
    handleBannerUpload: banner.handleSelectImage,
    handleImageRefUpload: imageRef.handleSelectImage,
    handleRemoveBanner,
    handleRemoveImageRef,
  };
};
