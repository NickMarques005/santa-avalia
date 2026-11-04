import type { ProfileAbout } from "@/features/profile/types/profile.types";

export interface EditProfileValues {
  about?: ProfileAbout;
  name: string;
  avatar: string;
  avatarId?: string | null;
  isProfilePrivate?: boolean;
}