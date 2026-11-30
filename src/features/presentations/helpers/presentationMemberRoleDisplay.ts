import type { IconType } from "react-icons";
import { LuBriefcase, LuClipboardCheck, LuCrown, LuShieldCheck } from "react-icons/lu";
import type { ResourceBadgeVariant } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import { ROLE_LABELS_SHORT } from "@/shared/types/auth/userRole.types";
import type { PresentationParticipant } from "../types/presentation.types";

export interface PresentationMemberRoleDisplay {
  label: string;
  variant: ResourceBadgeVariant;
  icon: IconType;
}

const BY_ROLE = {
  administrador: { label: ROLE_LABELS_SHORT.administrador, variant: "warning", icon: LuShieldCheck },
  gerente: { label: ROLE_LABELS_SHORT.gerente, variant: "info", icon: LuBriefcase },
  avaliador: { label: ROLE_LABELS_SHORT.avaliador, variant: "neutral", icon: LuClipboardCheck },
} satisfies Record<string, PresentationMemberRoleDisplay>;

// Criador vence o cargo; sem cargo conhecido cai em avaliador.
export const getPresentationMemberRoleDisplay = (
  participant: PresentationParticipant,
  creatorId?: string,
): PresentationMemberRoleDisplay => {
  if (participant.user.id === creatorId) return { label: "Criador", variant: "purple", icon: LuCrown };
  return BY_ROLE[participant.user.role as keyof typeof BY_ROLE] ?? BY_ROLE.avaliador;
};
