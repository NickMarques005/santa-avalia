import { isEventFinished } from "@/features/events/types/event.structure.types";
import type { EventResults } from "@/features/evaluations/types/evaluation.consolidation.types";
import type { EventLifecycleInfo } from "@/features/events/types/event.lifecycle.types";

// Funções PURAS da página de pós-evento (Fase 6): resumo do resultado consolidado e regras de publicação.
// O servidor é quem decide (409 com `code`); estas funções só evitam oferecer o botão quando já se sabe que vai falhar.

export interface EventResultsDigest {
  // Projetos com nota (entram no ranking) / total de projetos do evento / sem nota.
  rankedCount: number;
  totalProjects: number;
  unrankedCount: number;
  // Projetos cuja nota mudou depois do encerramento (descartar/restaurar avaliação).
  revisedCount: number;
  // Escala das notas (`displayMaxScore`); 10 quando ninguém tem nota.
  maxScore: number;
  // Média das notas dos projetos COM nota, na escala `maxScore`; `null` sem nenhuma.
  average: number | null;
  best: number | null;
  lowest: number | null;
  // Os melhores colocados (posição 1 e empates; até `topLimit` projetos).
  top: { projectId: string; name: string; rank: number; tied: boolean; score: number }[];
}

const round2 = (value: number) => Math.round(value * 100) / 100;

export const summarizeEventResults = (results: EventResults, topLimit = 3): EventResultsDigest => {
  const scored = results.items.filter(
    (item): item is typeof item & { rank: number; displayScore: number } =>
      item.rank !== null && typeof item.displayScore === "number",
  );
  const scores = scored.map((item) => item.displayScore);
  const maxScore = scored[0]?.displayMaxScore ?? results.items[0]?.displayMaxScore ?? 10;

  return {
    rankedCount: results.summary.rankedCount,
    totalProjects: results.summary.totalProjects,
    unrankedCount: results.summary.unrankedCount,
    revisedCount: results.summary.revisedCount,
    maxScore,
    average: scores.length > 0 ? round2(scores.reduce((sum, score) => sum + score, 0) / scores.length) : null,
    best: scores.length > 0 ? round2(Math.max(...scores)) : null,
    lowest: scores.length > 0 ? round2(Math.min(...scores)) : null,
    top: [...scored]
      .sort((a, b) => a.rank - b.rank || a.projectName.localeCompare(b.projectName, "pt-BR"))
      .slice(0, topLimit)
      .map((item) => ({
        projectId: item.projectId,
        name: item.projectName,
        rank: item.rank,
        tied: item.tied,
        score: round2(item.displayScore),
      })),
  };
};

// Por que NÃO dá para publicar agora (texto para o organizador), ou `null` se dá. `digest` ausente = o usuário não vê o
// resultado consolidado: nesse caso só as regras de estado valem e o servidor valida o resto.
export const getPublishResultsBlock = (input: {
  lifecycle: Pick<EventLifecycleInfo, "status" | "isArchived" | "rankFrozenAt" | "resultsPublishedAt"> | null;
  digest: Pick<EventResultsDigest, "rankedCount"> | null;
}): string | null => {
  const { lifecycle, digest } = input;
  if (!lifecycle) return null;
  if (lifecycle.resultsPublishedAt) return null;
  if (!isEventFinished(lifecycle.status)) return "Os resultados só podem ser publicados depois que o evento for encerrado.";
  if (lifecycle.isArchived) return "Evento arquivado — desarquive para publicar os resultados.";
  if (!lifecycle.rankFrozenAt) {
    return "Os resultados deste evento não foram congelados no encerramento, então não podem ser publicados.";
  }
  if (digest && digest.rankedCount === 0) return "Nenhum projeto recebeu nota — não há resultado para publicar.";
  return null;
};

export interface PublishNotesInput {
  digest: Pick<EventResultsDigest, "rankedCount" | "unrankedCount"> | null;
  // `settings.evaluation.feedbackVisibleToPublic` / `anonymous`.
  feedbackVisibleToPublic: boolean;
  anonymousEvaluators: boolean;
}

// Frases do diálogo "Publicar resultados": o que passa a ficar visível, quem é avisado e o que deixa de ser permitido.
export const buildPublishNotes = ({ digest, feedbackVisibleToPublic, anonymousEvaluators }: PublishNotesInput): string[] => {
  const notes: string[] = [];

  notes.push(
    "A nota média e a posição de cada projeto passam a aparecer na página pública do evento (que continua seguindo a visibilidade do evento).",
  );

  if (digest) {
    const ranked = `${digest.rankedCount} ${digest.rankedCount === 1 ? "projeto com nota entra" : "projetos com nota entram"} no ranking`;
    notes.push(
      digest.unrankedCount > 0
        ? `${ranked}; ${digest.unrankedCount} ${digest.unrankedCount === 1 ? "fica sem nota" : "ficam sem nota"}.`
        : `${ranked}.`,
    );
  }

  notes.push(
    feedbackVisibleToPublic
      ? `As avaliações individuais e os comentários dos avaliadores ficam visíveis ao público${anonymousEvaluators ? ", sem identificar quem avaliou" : ""}.`
      : "Os comentários dos avaliadores NÃO ficam públicos — só os autores dos projetos (logados com o mesmo e-mail do cadastro) os veem.",
  );

  notes.push("Organizadores, avaliadores e autores com conta são avisados — só na primeira publicação do evento.");
  notes.push(
    "Enquanto estiver publicado, descartar ou restaurar avaliações fica bloqueado. Você pode retirar a publicação a qualquer momento.",
  );
  return notes;
};

export interface OutcomeRow {
  key: "average" | "ranking" | "coverage" | "revisions";
  label: string;
  // Valor/descrição já formatados para exibição.
  description: string;
}

const formatScore = (value: number) => value.toLocaleString("pt-BR", { maximumFractionDigits: 2 });

// Linhas do painel "Resultado do evento" (quem pode ver o resultado consolidado). Sem nota alguma, as linhas dizem isso
// em vez de mostrar zeros.
export const buildOutcomeRows = (digest: EventResultsDigest): OutcomeRow[] => {
  const rows: OutcomeRow[] = [];

  rows.push({
    key: "average",
    label: "Nota média do evento",
    description:
      digest.average === null
        ? "Nenhum projeto recebeu nota."
        : `${formatScore(digest.average)} de ${formatScore(digest.maxScore)} — melhor ${formatScore(digest.best ?? 0)}, menor ${formatScore(digest.lowest ?? 0)}.`,
  });

  const leader = digest.top[0];
  rows.push({
    key: "ranking",
    label: "Ranking de projetos",
    description: leader
      ? `${leader.rank}º ${leader.name} (${formatScore(leader.score)})${leader.tied ? " — empate" : ""}${digest.top.length > 1 ? ` e mais ${digest.top.length - 1} no pódio` : ""}.`
      : "Sem ranking: nenhum projeto recebeu nota.",
  });

  rows.push({
    key: "coverage",
    label: "Projetos com nota",
    description: `${digest.rankedCount} de ${digest.totalProjects} ${digest.totalProjects === 1 ? "projeto" : "projetos"}.`,
  });

  if (digest.revisedCount > 0) {
    rows.push({
      key: "revisions",
      label: "Revisados após o encerramento",
      description: `${digest.revisedCount} ${digest.revisedCount === 1 ? "projeto teve" : "projetos tiveram"} a nota alterada por descarte/restauração de avaliação.`,
    });
  }

  return rows;
};
