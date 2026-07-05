// Configuração
export { CLOUDINARY_CLOUD_NAME } from "./CloudinaryConfig";

// Tipos
export type { UploadContext, UploadResponse } from "./types/cloudinary.types";

// Operações de imagem
export { uploadImage } from "./storage/image/uploadImage";
export { deleteImage } from "./storage/image/deleteImage";