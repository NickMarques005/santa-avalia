import { LuCheck, LuCrown } from "react-icons/lu";
import type { AvatarCornerBadgeProps } from "./types";

// Selos recorrentes — quem usa espalha o preset e sobrescreve o que precisar ({ ...AVATAR_BADGE_PRESETS.leader, size: 18 }).
export const AVATAR_BADGE_PRESETS = {
  // Mesmo visual da coroa de líder dos cards de integrante (PublicGroupMemberCard).
  leader: { icon: LuCrown, background: "#e0a420", title: "Líder do grupo" },
  done: { icon: LuCheck, background: "#16a34a", title: "Concluído" },
  pending: { background: "#f59e0b", title: "Pendente" },
} satisfies Record<string, AvatarCornerBadgeProps>;
