import { z } from "zod";

export const signInValidationSchema = z.object({
    email: z.string().email("Email inválido"),
    password: z.string().min(1, "Senha obrigatória")
    .max(128, "Senha deve ter no máximo 128 caracteres"),
});