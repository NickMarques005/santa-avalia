import { z } from "zod";

export const forgotPasswordValidationSchema = z.object({
    email: z.string().email("Email inválido"),
});