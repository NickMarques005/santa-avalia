import { UserData } from "@/features/user/types/user.types";
import { z } from "zod";

export const settingsAccountValidationSchema = z.object({
  username: z
    .string()
    .min(3, "O nome de usuário deve ter no mínimo 3 caracteres.")
    .max(20, "O nome de usuário deve ter no máximo 20 caracteres.")
    .regex(/^[a-zA-Z0-9._-]+$/, "Use apenas letras, números, pontos e hífens."),
});

export const settingsDeleteAccountSchema = (user: UserData | null) =>
  z.object({
    usernameOrEmail: z
      .string()
      .min(3, "Informe seu nome de usuário ou email.")
      .refine(
        (val) => {
          const typed = val.trim().toLowerCase();
          return (
            typed === user?.username?.toLowerCase() || typed === user?.email?.toLowerCase()
          );
        },
        { message: "Nome de usuário ou email não confere com sua conta." }
      ),
  });