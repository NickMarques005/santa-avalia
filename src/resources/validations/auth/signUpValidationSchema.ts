import { z } from "zod";

export const signUpValidationSchema = z.object({
    name: z.string().min(2, "Nome é obrigatório e precisa conter pelo menos 2 caracteres"),
    email: z.string().email("Email inválido"),
    password: z.string().min(8, "Senha deve ter no mínimo 8 caracteres"),
    confirmPassword: z.string().min(8, "Confirmar senha deve ter no mínimo 8 caracteres"),
});