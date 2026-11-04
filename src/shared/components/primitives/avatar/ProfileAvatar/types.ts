import type { IconType } from "react-icons";

export interface ProfileAvatarProps {
  avatarImage?: string;
  size?: number | string;
  backgroundColor?: string;
  iconColor?: string;
  boxShadow?: string;
  // Ícone mostrado quando não há imagem. Padrão: FaUser.
  fallbackIcon?: IconType;
}