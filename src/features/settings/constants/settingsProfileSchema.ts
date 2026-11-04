import { z } from "zod";
import { PROFILE_ABOUT_LIMITS } from "@/features/profile/types/profile.types";

export const settingsProfileValidationSchema = z.object({
  name: z
    .string()
    .min(3, "O nome deve ter pelo menos 3 caracteres")
    .max(45, "Nome muito longo"),
});

// Mesmas regras do UpdateProfileSchema do backend (o servidor revalida): link vazio limpa o campo; senão https + domínio.
const optionalLink = (domains?: readonly string[]) =>
  z
    .string()
    .trim()
    .max(PROFILE_ABOUT_LIMITS.link, "Link muito longo")
    .refine(
      (value) => {
        if (value === "") return true;
        try {
          const url = new URL(value);
          if (url.protocol !== "https:") return false;
          return !domains || domains.some((domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`));
        } catch {
          return false;
        }
      },
      { message: "Link inválido (use https e o endereço correto)" },
    );

export const settingsProfileAboutSchema = z.object({
  bio: z.string().trim().max(PROFILE_ABOUT_LIMITS.bio, "Bio muito longa"),
  institution: z.string().trim().max(PROFILE_ABOUT_LIMITS.institution, "Texto muito longo"),
  position: z.string().trim().max(PROFILE_ABOUT_LIMITS.position, "Texto muito longo"),
  lattesUrl: optionalLink(["lattes.cnpq.br"]),
  linkedinUrl: optionalLink(["linkedin.com"]),
  websiteUrl: optionalLink(),
});
