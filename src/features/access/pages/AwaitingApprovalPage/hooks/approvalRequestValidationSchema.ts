import { z } from "zod";

export const approvalRequestValidationSchema = z.object({
  requestEmail: z
    .string()
    .min(1, "Informe seu e-mail ou nome de usuário.")
    .min(3, "O nome de usuário deve ter pelo menos 3 caracteres.")
    .max(150, "O valor informado é muito longo.")
    .refine(
      (value) => {
        const trimmed = value.trim();
        const isEmail = trimmed.includes("@");
        if (!isEmail) return true; // nome de usuário, sem validação de formato
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(trimmed);
      },
      { message: "Informe um e-mail válido." }
    ),
});

export type ApprovalRequestValidationSchema = z.infer<
  typeof approvalRequestValidationSchema
>;