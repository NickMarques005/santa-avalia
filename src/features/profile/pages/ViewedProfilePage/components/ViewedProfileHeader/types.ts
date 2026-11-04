import type { PublicProfile } from "@/features/profile/types/profile.types";

export interface ViewedProfileHeaderProps {
  profile: PublicProfile;
  className?: string;
  /** Presente só quando o visitante pode adicionar este perfil a um evento. */
  onAddToEvent?: () => void;
}
