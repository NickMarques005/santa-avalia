import { useRef } from "react";

export const useProfilePictureSectionHandling = () => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleOpenFileDialog = () => {
    fileInputRef.current?.click();
  };

  const resetFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = ""; // Isso permite reupload com mesmo nome
    }
  };

  return {
    fileInputRef,
    handleOpenFileDialog,
    resetFileInput
  };
};
