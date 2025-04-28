import { z } from "zod";

export const resendAccountVerificationValidationSchema = z.object({
    resendEmail: z.string().email("Email inválido")
});