export interface AvatarGroupMember {
    id: string;
    name: string;
    avatar?: string;
    color?: string;
}

// Temas de avatar (scheme × variant) — os mesmos em AvatarWrap e AvatarGroup. Fonte visual única:
// shared/styles/mixins/_avatar-schemes.mixins.scss. Todo scheme tem os três variants (filled, glass, outline).
export type AvatarScheme =
  | "primary"
  | "neutral"
  | "white"
  | "admin"
  | "sunset"
  | "berry"
  | "lagoon"
  | "gray"
  | "light"
  | "dark"
  | "ocean";

export type AvatarVariant = "filled" | "glass" | "outline";
