import type { EventClosePreview } from "@/features/events/types/event.lifecycle.types";

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

// Frases do diálogo "Encerrar evento" a partir do `close-preview` (Fase 5). Só descreve o que o encerramento FAZ — as
// avaliações abertas têm resumo próprio (`LivePendingEvaluationsSummary`). A última frase vale sempre: avisa que o
// resultado é congelado e como as correções posteriores aparecem.
export const buildClosePreviewNotes = (preview: EventClosePreview): string[] => {
  const notes: string[] = [];
  const { projects } = preview;

  if (projects.total === 0) {
    notes.push("O evento não tem projetos publicados — não haverá resultados.");
  } else if (!preview.rankingExpected) {
    notes.push("Nenhuma avaliação com nota até agora: o evento será encerrado sem ranking.");
  } else if (projects.withoutGrade > 0) {
    notes.push(
      projects.withoutGrade === 1
        ? "1 projeto não tem nenhuma avaliação com nota — fica sem nota e fora do ranking."
        : `${projects.withoutGrade} projetos não têm nenhuma avaliação com nota — ficam sem nota e fora do ranking.`,
    );
  }

  if (preview.formsToClose > 0) {
    notes.push(
      `${plural(preview.formsToClose, "formulário publicado será encerrado", "formulários publicados serão encerrados")}.`,
    );
  }
  if (preview.onCompleteReports > 0) {
    notes.push(
      `${plural(preview.onCompleteReports, "relatório automático será gerado", "relatórios automáticos serão gerados")} com o resultado final.`,
    );
  }

  notes.push(
    "O resultado é congelado no encerramento. Descartar ou restaurar uma avaliação depois ainda é possível, mas o projeto fica marcado como “revisado”.",
  );
  return notes;
};
