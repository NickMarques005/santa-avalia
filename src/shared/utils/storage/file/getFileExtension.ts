export const getImageFileExtensionFromMimeType = (mimeType: string): string => {
  switch (mimeType) {
    case "image/jpeg":
      return "jpg";
    case "image/png":
      return "png";
    default:
      throw new Error("Tipo de imagem não suportado.");
  }
}