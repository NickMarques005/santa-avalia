import type { ProfileAbout } from "@/features/profile/types/profile.types";

export interface ProfileAboutSectionProps {
  username: string;
  about: ProfileAbout;
  /** Quem vê é o dono: sem conteúdo, mostra o convite para completar o perfil. */
  isOwner: boolean;
}
