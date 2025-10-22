import { z } from "zod";

export const signUpValidationSchema = z
  .object({
    name: z.string()
    .min(2, "Nome é obrigatório")
    .max(45),
    email: z.string().email("Email inválido"),
    username: z
      .string()
      .min(3, "Nome de usuário deve ter no mínimo 3 caracteres")
      .max(20, "Máximo de 20 caracteres")
      .regex(
        /^[a-zA-Z0-9_.]+$/,
        "Só pode conter letras, números, underline (_) ou ponto (.)"
      ),
    password: z.string()
    .min(8, "Senha deve ter no mínimo 8 caracteres")
    .max(128, "Senha deve ter no máximo 128 caracteres"),
    confirmPassword: z
      .string()
      .min(8, "Confirmação deve ter no mínimo 8 caracteres")
      .max(128, "Senha deve ter no máximo 128 caracteres"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "As senhas não coincidem",
  });

export type SignUpFormSchema = z.infer<typeof signUpValidationSchema>;
