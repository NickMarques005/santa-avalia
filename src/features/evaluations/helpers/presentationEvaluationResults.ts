import type {
  ConsolidatedEntry,
  ConsolidatedResult,
  EvaluatorProjectResult,
} from "@/features/evaluations/types/evaluation.consolidation.types";
import type { PresentationResults } from "@/features/presentations/types/presentation.types";

// O resultado da apresentação (GET /presentations/:id/results) no formato dos componentes de resultado do evento.
// Apresentação não tem descarte, pesos por avaliador nem outlier: esses campos ficam neutros.

interface Pair {
  projectId: string;
  formId: string;
  formTitle: string | null;
}

export const toPresentationConsolidated = (
  results: PresentationResults,
  pair: Pair,
): ConsolidatedResult => {
  const rows = results.evaluations.filter(
    (e) => e.projectId === pair.projectId && e.formId === pair.formId,
  );
  const toEntry = (
    row: PresentationResults["evaluations"][number],
  ): ConsolidatedEntry => ({
    evaluationId: row.id,
    evaluatorId: row.evaluatorId,
    evaluatorName: row.evaluatorName,
    isExternal: row.isExternal,
    grade: row.grade,
    percentage:
      row.grade === null ? null : (row.grade / results.maxGrade) * 100,
    deviation: null,
    weight: 1,
    outlier: false,
    discarded: false,
    discardReason: null,
    discardedAt: null,
    generalFeedback: row.generalFeedback,
    publicFeedbackHidden: false,
    submittedAt: row.submittedAt,
  });
  const completed = rows.filter((row) => row.status === "completed");
  const entries = completed.filter((row) => row.grade !== null).map(toEntry);
  const ungradedEntries = completed
    .filter((row) => row.grade === null)
    .map(toEntry);
  const formResult = results.projects
    .find((p) => p.projectId === pair.projectId)
    ?.forms.find((f) => f.formId === pair.formId);

  return {
    contextType: "event",
    formAssignmentId: "",
    formId: pair.formId,
    formTitle: pair.formTitle,
    projectId: pair.projectId,
    // Enviadas e nenhuma com nota = formulário sem pontuação.
    gradeMode:
      completed.length > 0 && entries.length === 0 ? "none" : "calculated",
    maxScore: results.maxGrade,
    finalGrade: formResult?.grade ?? null,
    finalPercentage:
      formResult?.grade == null
        ? null
        : (formResult.grade / results.maxGrade) * 100,
    method: "simpleMean",
    effectiveMethod: "simpleMean",
    weightsFallback: false,
    evaluationsConsidered: entries.length,
    expectedEvaluators: formResult?.totalCount ?? rows.length,
    evaluationsDiscarded: 0,
    outlierThresholdPoints: null,
    outliers: [],
    entries,
    ungradedEntries,
    computedAt: new Date().toISOString(),
  };
};

export const toPresentationProjectResult = (
  results: PresentationResults,
  projectId: string,
): (EvaluatorProjectResult & { passed: boolean | null }) | null => {
  const project = results.projects.find((p) => p.projectId === projectId);
  if (!project) return null;
  const tied =
    project.position !== null &&
    results.projects.filter((p) => p.position === project.position).length > 1;

  return {
    projectId,
    projectName: project.name,
    status: results.isPartial ? "provisional" : "final",
    method: results.weighted ? "weightedMean" : "simpleMean",
    finalPercentage:
      project.grade === null ? null : (project.grade / results.maxGrade) * 100,
    displayScore: project.grade,
    displayMaxScore: results.maxGrade,
    evaluationsCount: project.submittedCount,
    rank: project.position,
    tied,
    rankedCount: results.projects.filter((p) => p.position !== null).length,
    computedAt: null,
    perFormScores: project.forms
      .filter((form) => form.grade !== null)
      .map((form) => ({
        formAssignmentId: form.formId,
        formId: form.formId,
        formTitle: form.title,
        maxScore: results.maxGrade,
        percentage: ((form.grade as number) / results.maxGrade) * 100,
        score: form.grade as number,
        evaluationsCount: form.submittedCount,
      })),
    passed: project.passed ?? null,
  };
};
