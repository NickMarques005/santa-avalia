import { CLOUDINARY_CLOUD_NAME, CLOUDINARY_UPLOAD_PRESET } from "../../CloudinaryConfig";

interface CloudinaryUploadResponse {
  secure_url: string;
  public_id: string;
  original_filename: string;
  error?: { message: string };
}

export const uploadImage = async (
  file: File
): Promise<{ url: string; publicId: string }> => {
  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    const data = (await response.json()) as CloudinaryUploadResponse;

    if (!response.ok || !data.secure_url || !data.public_id) {
      throw new Error(data.error?.message || "Erro ao fazer upload da imagem no Cloudinary");
    }

    return {
      url: data.secure_url,
      publicId: data.public_id,
    };
  } catch (error) {
    console.error("Erro no uploadImage:", error);
    throw error;
  }
};
