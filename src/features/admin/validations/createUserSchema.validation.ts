import { APP_ROLE_KEYS } from "@/shared/types/auth/userRole.types";
import z from "zod";

export const createUserSchema = z.object({
  name: z
    .string()
    .min(2, "Nome deve ter ao menos 2 caracteres")
    .max(80, "Nome muito longo"),
  username: z
    .string()
    .min(3, "Username deve ter ao menos 3 caracteres")
    .max(40, "Username muito longo")
    .regex(/^[a-z0-9_.-]+$/, "Apenas letras minúsculas, números, _ . e -"),
  email: z.string().email("Email inválido"),
  role: z.enum(APP_ROLE_KEYS, { required_error: "Selecione um cargo" }),
});