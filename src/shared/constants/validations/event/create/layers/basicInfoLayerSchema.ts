import { z } from "zod";

export const basicInfoSchema = z.object({
  name: z.string().min(3, "Nome muito curto"),
  shortDescription: z
    .string()
    .max(160, "Máx 160 caracteres")
    .optional()
    .nullable(),
  // URL retornada pelo backend após upload — usada apenas para exibir preview
  imageUrl: z.string().optional().nullable(),
  // publicId do Cloudinary retornado pelo backend — enviado no payload do save
  // para o backend mover a imagem de temp/ para a pasta definitiva
  // o frontend não usa este valor para nada além de repassar no submit
  imageId: z.string().optional().nullable(),
});

export type BasicInfoSchema = z.infer<typeof basicInfoSchema>;
