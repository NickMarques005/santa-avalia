import { IconType } from "react-icons";
import type { AvatarGroupMember, AvatarScheme, AvatarVariant } from "@/shared/types/components/avatar.types";

export type AvatarGroupItem = AvatarGroupMember | string;

export interface AvatarGroupProps {
  members?: AvatarGroupItem[];
  // Tema compartilhado com o AvatarWrap (ver _avatar-schemes.mixins.scss). Padrão: gray + filled —
  // avatar cinza com anel branco, para capas/fundos coloridos; "light" para fundos claros.
  scheme?: AvatarScheme;
  variant?: AvatarVariant;
  count?: number;
  maxVisible?: number;
  label?: string;
  hasLabel?: boolean;
  singleMemberLabel?: string;
  multipleMembersLabel?: string;
  noMembersLabel?: string;
  size?: number;
  style?: React.CSSProperties;
  labelClassName?: string;
  // Ícone exibido no placeholder de quem não tem avatar — default FaUser
  // (pessoas); ex: LuFolder pra grupos de projetos.
  fallbackIcon?: IconType;
}