import { isEventFinished } from "@/features/events/types/event.structure.types";
import type { EventLifecycleInfo } from "@/features/events/types/event.lifecycle.types";

// Funções PURAS da publicação dos resultados (Fase 6).
// O servidor é quem decide (409 com `code`); estas funções só evitam oferecer o botão quando já se sabe que vai falhar.

export interface PublishResultsCounts {
  rankedCount: number;
  unrankedCount: number;
}

// Por que NÃO dá para publicar agora (texto para o organizador), ou `null` se dá. `digest` ausente = o usuário não vê o
// resultado consolidado: nesse caso só as regras de estado valem e o servidor valida o resto.
export const getPublishResultsBlock = (input: {
  lifecycle: Pick<EventLifecycleInfo, "status" | "isArchived" | "rankFrozenAt" | "resultsPublishedAt"> | null;
  digest: Pick<PublishResultsCounts, "rankedCount"> | null;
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
  digest: PublishResultsCounts | null;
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
      ? `As avaliações individuais (nota e comentário) ficam visíveis ao público${anonymousEvaluators ? ", sem identificar quem avaliou" : ""}. Comentários escondidos pela organização continuam ocultos.`
      : "As avaliações individuais NÃO ficam públicas — só os autores dos projetos (logados com o mesmo e-mail do cadastro) e a organização as veem.",
  );

  notes.push("Organizadores, avaliadores e autores com conta são avisados — só na primeira publicação do evento.");
  notes.push(
    "Enquanto estiver publicado, descartar ou restaurar avaliações fica bloqueado. Você pode retirar a publicação a qualquer momento.",
  );
  return notes;
};
