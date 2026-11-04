import type { ProfileEventItem } from "@/features/profile/types/profile.types";

export interface ProfileEventCardProps {
  event: ProfileEventItem;
  /** Quem vê é o dono do perfil: libera "Continuar avaliando" e a nota média. */
  isOwner: boolean;
  className?: string;
}
