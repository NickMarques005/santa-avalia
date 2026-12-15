import { isEventFinished } from "@/shared/types/event/event.structure.types";
import type { EventLifecycleInfo } from "@/features/events/types/event.lifecycle.types";

// Funções PURAS da publicação dos resultados.
// O servidor é quem decide (409 com `code`); estas funções só evitam oferecer o botão quando já se sabe que vai falhar.

export interface PublishResultsCounts {
  gradedCount: number;
  ungradedCount: number;
  /** Prêmios com pelo menos um projeto premiado. */
  awardedCount: number;
  /** Prêmios sem nenhum projeto (não aparecem para membros/público). */
  emptyAwardCount: number;
}

// Por que NÃO dá para publicar agora (texto para o organizador), ou `null` se dá. `digest` ausente = o usuário não vê o
// resultado consolidado: nesse caso só as regras de estado valem e o servidor valida o resto.
export const getPublishResultsBlock = (input: {
  lifecycle: Pick<EventLifecycleInfo, "status" | "isArchived" | "rankFrozenAt" | "resultsPublishedAt"> | null;
  digest: Pick<PublishResultsCounts, "gradedCount" | "awardedCount"> | null;
}): string | null => {
  const { lifecycle, digest } = input;
  if (!lifecycle) return null;
  if (lifecycle.resultsPublishedAt) return null;
  if (!isEventFinished(lifecycle.status)) return "Os resultados só podem ser publicados depois que o evento for encerrado.";
  if (lifecycle.isArchived) return "Evento arquivado — desarquive para publicar os resultados.";
  if (!lifecycle.rankFrozenAt) {
    return "Os resultados deste evento não foram congelados no encerramento, então não podem ser publicados.";
  }
  if (digest && digest.gradedCount === 0 && digest.awardedCount === 0) {
    return "Nenhum projeto recebeu nota nem prêmio — não há resultado para publicar.";
  }
  return null;
};

export interface PublishNotesInput {
  digest: PublishResultsCounts | null;
  // `settings.evaluation.showGradesToPublic` / `feedbackVisibleToPublic` / `anonymous`.
  showGradesToPublic: boolean;
  feedbackVisibleToPublic: boolean;
  anonymousEvaluators: boolean;
}

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

// Frases do diálogo "Publicar resultados": o que passa a ficar visível, quem é avisado e o que deixa de ser permitido.
export const buildPublishNotes = ({
  digest,
  showGradesToPublic,
  feedbackVisibleToPublic,
  anonymousEvaluators,
}: PublishNotesInput): string[] => {
  const notes: string[] = [];

  if (digest) {
    notes.push(
      digest.awardedCount > 0
        ? `${plural(digest.awardedCount, "premiação passa", "premiações passam")} a aparecer na página pública do evento, com os projetos premiados.`
        : "Nenhuma premiação com projeto — a página pública não mostra premiados.",
    );
    if (digest.emptyAwardCount > 0) {
      notes.push(`${plural(digest.emptyAwardCount, "premiação sem projeto fica oculta", "premiações sem projeto ficam ocultas")}.`);
    }
  }

  notes.push(
    showGradesToPublic
      ? "A nota de cada projeto fica visível na página pública (configuração do evento)."
      : "A nota dos projetos NÃO fica pública — só a organização e os autores do próprio projeto a veem.",
  );

  if (digest && digest.ungradedCount > 0) {
    notes.push(`${plural(digest.ungradedCount, "projeto ficou", "projetos ficaram")} sem nota.`);
  }

  notes.push(
    feedbackVisibleToPublic
      ? `As avaliações individuais (comentários${showGradesToPublic ? " e nota" : ""}) ficam visíveis ao público${anonymousEvaluators ? ", sem identificar quem avaliou" : ""}. Comentários escondidos pela organização continuam ocultos.`
      : "As avaliações individuais NÃO ficam públicas — só os autores dos projetos (logados com o mesmo e-mail do cadastro) e a organização as veem.",
  );

  notes.push("Organizadores, avaliadores e autores com conta são avisados — só na primeira publicação do evento. Autores premiados recebem o aviso do prêmio.");
  notes.push(
    "Enquanto estiver publicado, descartar ou restaurar avaliações e editar a premiação ficam bloqueados. Você pode retirar a publicação a qualquer momento.",
  );
  return notes;
};
