import { formatAwardScore } from "@/features/awards/helpers/awardScore";
import type { Award, AwardsList } from "@/features/awards/types/award.types";

/** Como os premiados de um prêmio foram definidos, em texto para a gestão. */
export interface AwardCriteria {
  /** Curto, para o selo do card. */
  label: string;
  /** Título do bloco no painel de detalhes. */
  title: string;
  description: string;
  /** Contagens do que a regra e a organização fizeram (só no prêmio por nota). */
  stats: string[];
}

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

const joinNames = (names: string[]) =>
  names.length <= 1 ? (names[0] ?? "") : `${names.slice(0, -1).join(", ")} e ${names[names.length - 1]}`;

// Regra do backend: vencedores = (nota mínima [+ disciplinas] − retirados) ∪ incluídos; manual = só incluídos.
export const describeAwardCriteria = (award: Award, list: AwardsList): AwardCriteria => {
  if (award.rule.type === "manual") {
    return {
      label: "Seleção manual",
      title: "Seleção manual",
      description:
        "A organização escolheu os projetos premiados um a um, sem nota de corte. A nota ao lado de cada projeto serve só de referência.",
      stats: [],
    };
  }

  const minScore = `${formatAwardScore(((award.rule.minPercentage ?? 0) * list.maxScore) / 100)}/${list.maxScore}`;
  const disciplines = list.disciplines
    .filter((discipline) => award.rule.disciplineIds.includes(discipline.id))
    .map((discipline) => discipline.name);
  const byRule = award.winners.filter((winner) => winner.source === "rule").length;
  const included = award.winners.length - byRule;
  // `ruleMatchCount` conta antes das retiradas: a diferença são os que a organização tirou.
  const removed = Math.max(0, award.ruleMatchCount - byRule);

  return {
    label: disciplines.length > 0 ? `Nota mínima ${minScore} · ${joinNames(disciplines)}` : `Nota mínima ${minScore}`,
    title: `Nota mínima de ${minScore}`,
    description: `Recebem o prêmio os projetos com nota final igual ou maior que ${minScore}${
      disciplines.length > 0 ? `, das disciplinas ${joinNames(disciplines)}` : ""
    }. Projetos sem nota só entram se a organização os incluir.`,
    stats: [
      plural(award.ruleMatchCount, "atingiu a nota", "atingiram a nota"),
      included > 0 ? plural(included, "incluído pela organização", "incluídos pela organização") : null,
      removed > 0 ? plural(removed, "retirado pela organização", "retirados pela organização") : null,
    ].filter((stat): stat is string => stat !== null),
  };
};
