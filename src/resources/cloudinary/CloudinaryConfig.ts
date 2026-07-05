// Único valor do Cloudinary permitido no frontend —
// aparece em toda URL de imagem gerada, não tem como esconder.
// API_KEY, API_SECRET e qualquer outra credencial ficam exclusivamente no backend.
export const CLOUDINARY_CLOUD_NAME = import.meta.env
  .VITE_CLOUDINARY_CLOUD_NAME!;
