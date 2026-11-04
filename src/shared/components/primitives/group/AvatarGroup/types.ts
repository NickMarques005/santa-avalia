import { IconType } from "react-icons";
import { AvatarGroupMember } from "@/shared/types/components/avatar.types";

export type AvatarGroupItem = AvatarGroupMember | string;

// neutral (padrão): borda branca sólida, avatar cinza — pensado pra avatares
// sobre capas/fundos coloridos ou escuros (ex: cover de card, header de projeto).
// light: avatar branco com ícone/texto escuro — pensado pra avatares sobre
// fundos claros/brancos (corpo de card, células de tabela), onde a borda
// branca do neutral perde contraste e "some".
// dark: avatar escuro com ícone/texto claro — pensado pra avatares sobre
// fundos/temas escuros (painéis, overlays dark).
// primary: mesmo scheme vermelho do Button — foco na ação/dono principal.
// admin: mesmo scheme azul do Button — contextos administrativos/staff.
// ocean: dark glass azul-oceano — pensado pro fundo de oceano do
// LiveEventsSidebarWidget (e similares).
export type AvatarGroupVariant =
  | "neutral"
  | "light"
  | "dark"
  | "ocean"
  | "primary"
  | "admin";

export interface AvatarGroupProps {
  members?: AvatarGroupItem[];
  variant?: AvatarGroupVariant;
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