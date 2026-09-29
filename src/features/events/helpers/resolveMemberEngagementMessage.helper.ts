import type { MemberEngagementSummary } from "@/features/events/types/event.types";

export type MemberEngagementTone =
  | "excellent"
  | "good"
  | "moderate"
  | "low"
  | "none"
  | "personal-active"
  | "personal-idle";

export interface MemberEngagementMessage {
  tone: MemberEngagementTone;
  message: string;
}

// Times de 1 pessoa deixam a % sem sentido (1 ativo == "100% da equipe").
// Abaixo disso o texto vira pessoal, sem porcentagem.
const MIN_MEMBERS_FOR_PERCENTAGE = 2;

/**
 * Traduz MemberEngagementSummary (cru, vindo do backend) num tom + texto
 * pra o badge de CollaboratorsSection. Mantido no frontend de propósito —
 * é só apresentação/copy, sem regra de negócio que outro cliente precise
 * repetir.
 */
export function resolveMemberEngagementMessage(
  summary: MemberEngagementSummary,
): MemberEngagementMessage {
  const { totalMembers, activeMembers, activePercentage, periodDays } = summary;

  if (totalMembers < MIN_MEMBERS_FOR_PERCENTAGE) {
    return activeMembers > 0
      ? {
          tone: "personal-active",
          message: "Você está demonstrando ótimo engajamento. Continue assim!",
        }
      : {
          tone: "personal-idle",
          message: `Nenhuma atividade registrada nos últimos ${periodDays} dias. Que tal começar por aqui?`,
        };
  }

  if (activePercentage >= 75) {
    return {
      tone: "excellent",
      message: `Ótimo engajamento! ${activePercentage}% da equipe esteve ativa esta semana.`,
    };
  }

  if (activePercentage >= 50) {
    return {
      tone: "good",
      message: `Bom engajamento! ${activePercentage}% do time esteve ativo esta semana.`,
    };
  }

  if (activePercentage >= 25) {
    return {
      tone: "moderate",
      message: `Engajamento moderado essa semana (${activePercentage}% do time ativo). Vale incentivar a equipe a participar mais.`,
    };
  }

  if (activePercentage > 0) {
    return {
      tone: "low",
      message: `Baixo engajamento essa semana (${activePercentage}% do time ativo). Que tal chamar a equipe para participar?`,
    };
  }

  return {
    tone: "none",
    message: "Nenhuma atividade da equipe essa semana. Que tal reengajar o time?",
  };
}

export default resolveMemberEngagementMessage;
