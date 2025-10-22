import { z } from "zod";

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(6, "Senha atual é obrigatória."),
  newPassword: z
    .string()
    .min(8, "A nova senha deve ter pelo menos 8 caracteres."),
  confirmPassword: z.string()
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "As senhas não coincidem.",
  path: ["confirmPassword"],
});
