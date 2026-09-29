// Mock ponta a ponta usado pra exercitar MakeEvaluationPage/ViewEvaluationPage/
// EvaluationResultsPage: a avaliação "Avaliação de Apresentação" (form
// form-presentation-2) do projeto "IoT para Agricultura de Precisão"
// (live-proj-6), vínculo fa-8, na sessão ao vivo occ-3 — mesmos ids já
// usados pela aba "Avaliações" do evento ao vivo (liveEventFixtures.ts),
// só que aqui a definição completa do Form (seções/perguntas) e as
// respostas parciais da avaliação em andamento finalmente existem.
import { Form, FormSection } from "@/features/form/types/form.types";
import { FormAssignment } from "@/features/form/types/form-assignment.types";
import { FormQuestion } from "@/features/form/types/form-content.types";
import { DEFAULT_FORM_SETTINGS } from "@/features/form/types/form-settings.types";
import { DEFAULT_FORM_SCORING_CONFIG } from "@/features/form/types/form-scoring.types";
import { Evaluation, EvaluationAnswer } from "@/features/evaluations/types/evaluation.types";
import {
  EvaluationAssignedEvaluatorSummary,
  EvaluationDetailBundle,
  EvaluationEventSummary,
} from "@/features/evaluations/types/evaluation.detail.types";
import {
  MOCK_LIVE_EVENT_ID,
  MOCK_LIVE_EVENT_SLUG,
  buildLiveEvaluations,
  buildLiveEventPeriodBounds,
  buildLiveFormAssignments,
  buildLiveOccurrences,
  buildLiveProjects,
} from "@/features/events/mocks/live/liveEventFixtures";
import { buildMockLiveEvent } from "@/features/events/mocks/live/liveEvent.mock";

export const PRESENTATION_EVALUATION_FORM_ID = "form-presentation-2";
export const PRESENTATION_EVALUATION_FORM_ASSIGNMENT_ID = "fa-8";
export const PRESENTATION_EVALUATION_PROJECT_ID = "live-proj-6";
// Avaliação do avaliador u3 (Ana Costa) — a que está "in_progress", usada
// como caso de teste principal de MakeEvaluationPage.
export const PRESENTATION_EVALUATION_ID = "eval-fa-8-0";

interface CriterionSpec {
  id: string;
  question: string;
  description: string;
}

const CRITERIA: CriterionSpec[] = [
  {
    id: "q-clareza",
    question: "Clareza e organização da apresentação",
    description:
      "Avalia se a comunicação foi clara, objetiva e seguiu uma estrutura lógica fácil de acompanhar.",
  },
  {
    id: "q-dominio",
    question: "Domínio do conteúdo",
    description:
      "Avalia a segurança e a profundidade técnica demonstradas pela equipe ao apresentar o projeto.",
  },
  {
    id: "q-visuais",
    question: "Qualidade dos recursos visuais",
    description:
      "Avalia slides, protótipos e demonstrações usados para apoiar a apresentação.",
  },
  {
    id: "q-argumentacao",
    question: "Argumentação e resposta a perguntas",
    description:
      "Avalia a capacidade da equipe de sustentar decisões e responder perguntas da banca avaliadora.",
  },
  {
    id: "q-impacto",
    question: "Impacto e aplicabilidade da solução",
    description:
      "Avalia a relevância prática e o potencial de aplicação real do que foi apresentado.",
  },
];

const SECTION_ID = "s-criterios-apresentacao";

function buildQuestions(): FormQuestion[] {
  return CRITERIA.map((criterion, index) => ({
    id: criterion.id,
    type: "question",
    order: index,
    activeFeatures: ["description"],
    questionType: "rating",
    question: criterion.question,
    description: criterion.description,
    isRequired: true,
    scale: { max: 5, icon: "star" },
    weight: {
      enabled: true,
      percentage: 20,
      maxPoints: 2,
      scoringType: "auto",
    },
  }));
}

const PRESENTATION_SECTION: FormSection = {
  id: SECTION_ID,
  title: "Critérios de avaliação",
  description: "Avalie cada critério de 1 a 5 com base na apresentação do projeto.",
  content: buildQuestions(),
  order: 0,
  weight: { enabled: true, percentage: 100, maxPoints: 10 },
  endAction: "submit",
};

export const PRESENTATION_EVALUATION_FORM: Form = {
  id: PRESENTATION_EVALUATION_FORM_ID,
  type: "event",
  title: "Avaliação de Apresentação",
  description:
    "Avalie a apresentação do projeto considerando clareza, domínio técnico, recursos utilizados, argumentação e impacto da solução.",
  header: {
    title: "Avaliação de Apresentação",
    description:
      "Avalie a apresentação do projeto considerando clareza, domínio técnico, recursos utilizados, argumentação e impacto da solução.",
    bannerUrl: "https://picsum.photos/seed/form-presentation-2/1200/400",
  },
  theme: { color: "red" },
  settings: {
    ...DEFAULT_FORM_SETTINGS,
    evaluation: {
      ...DEFAULT_FORM_SETTINGS.evaluation,
      scoringMode: "enabled",
      maxScore: 10,
      showWeightsToEvaluator: false,
    },
  },
  scoring: {
    ...DEFAULT_FORM_SCORING_CONFIG,
    enabled: true,
    maxScore: 10,
  },
  sections: [PRESENTATION_SECTION],
  eventId: MOCK_LIVE_EVENT_ID,
  isPublished: true,
  createdAt: "2025-08-01T12:00:00.000Z",
  updatedAt: "2025-08-01T12:00:00.000Z",
  status: "published",
};

// 2 de 5 critérios já respondidos — demonstra restauração de rascunho ao
// abrir a avaliação "in_progress".
export const mockEvaluationAnswers: EvaluationAnswer[] = [
  {
    questionId: "q-clareza",
    sectionId: SECTION_ID,
    questionType: "rating",
    answer: 4,
  },
  {
    questionId: "q-dominio",
    sectionId: SECTION_ID,
    questionType: "rating",
    answer: 5,
  },
];

// Notas finais mockadas dos avaliadores que já completaram fa-8 (u1, u4) —
// usadas só pela consolidação mock (Parte 3/8), sem precisar fabricar
// respostas completas pra eles.
export const FA8_COMPLETED_FINAL_GRADES: Record<string, number> = {
  "eval-fa-8-1": 8.6, // u1 — Maria Silva
  "eval-fa-8-2": 6.2, // u4 — Rafael Santos (fora da curva, vira outlier)
};

// Comentário geral mockado dos mesmos dois avaliadores acima — usado só pela
// consolidação mock (EvaluationResultsPage), mesmo esquema de sobreposição
// do FA8_COMPLETED_FINAL_GRADES.
export const FA8_COMPLETED_FEEDBACK: Record<string, string> = {
  "eval-fa-8-1":
    "O projeto apresenta uma proposta muito relevante para o setor agrícola, com boa aplicação prática e uso adequado da tecnologia de IoT.",
  "eval-fa-8-2":
    "O projeto tem pontos positivos, mas ainda precisa melhorar na parte de análise de dados e na comprovação dos resultados obtidos.",
};

function resolveEventSummary(now: Date): EvaluationEventSummary {
  const event = buildMockLiveEvent(MOCK_LIVE_EVENT_SLUG);
  const bounds = buildLiveEventPeriodBounds(now);
  return {
    id: event.id,
    name: event.name,
    slug: event.slug,
    imageUrl: event.imageUrl,
    startsAt: bounds.startsAt,
    endsAt: bounds.endsAt,
    effectiveEndAt: event.effectiveEndAt ?? new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
  };
}

// Progresso de cada avaliador atribuído nesse vínculo — derivado das
// Evaluations reais do mesmo formAssignment (não um campo novo fabricado à
// toa: só cruza dado que já existe em buildLiveEvaluations).
function resolveAssignedEvaluators(formAssignment: FormAssignment): EvaluationAssignedEvaluatorSummary[] {
  const evaluationsByEvaluator = new Map(
    buildLiveEvaluations()
      .filter((e) => e.formAssignmentId === formAssignment.id)
      .map((e) => [e.evaluatorId, e]),
  );

  return formAssignment.gradedEvaluators.map((evaluator) => ({
    ...evaluator,
    hasCompleted: evaluationsByEvaluator.get(evaluator.userId)?.status === "completed",
  }));
}

// Monta o bundle completo que a página de avaliação precisa — evaluation +
// form + evento + projeto + form assignment + sessão + equipe + avaliadores.
// Só resolve de verdade pra avaliações do vínculo fa-8 (o caso de teste
// ponta a ponta); pra qualquer outro id, devolve null (a UI trata como
// "avaliação não encontrada").
export function buildEvaluationDetailBundle(evaluationId: string): EvaluationDetailBundle | null {
  const now = new Date();
  const baseEvaluation = buildLiveEvaluations().find((e) => e.id === evaluationId);
  const formAssignment = buildLiveFormAssignments().find(
    (fa) => fa.id === PRESENTATION_EVALUATION_FORM_ASSIGNMENT_ID,
  );
  const project = buildLiveProjects().find((p) => p.id === PRESENTATION_EVALUATION_PROJECT_ID);
  const occurrence = buildLiveOccurrences(now).find((o) => o.id === "occ-3") ?? null;

  if (!baseEvaluation || !formAssignment || !project) return null;
  if (baseEvaluation.formId !== PRESENTATION_EVALUATION_FORM_ID) return null;

  const isPrimaryEvaluation = evaluationId === PRESENTATION_EVALUATION_ID;
  const finalGrade = FA8_COMPLETED_FINAL_GRADES[evaluationId];

  const evaluation: Evaluation = {
    ...baseEvaluation,
    answers: isPrimaryEvaluation ? mockEvaluationAnswers : baseEvaluation.answers,
    finalGrade: finalGrade ?? baseEvaluation.finalGrade,
  };

  return {
    evaluation,
    form: PRESENTATION_EVALUATION_FORM,
    event: resolveEventSummary(now),
    project,
    formAssignment,
    occurrence,
    teamMembers: project.groupMembers ?? [],
    assignedEvaluators: resolveAssignedEvaluators(formAssignment),
  };
}

// Todas as Evaluations do vínculo fa-8 (com finalGrade mockado sobreposto
// pros avaliadores já completos) — usado pela consolidação mock
// (useGetConsolidatedResult).
export function buildFa8Evaluations(): Evaluation[] {
  return buildLiveEvaluations()
    .filter((e) => e.formAssignmentId === PRESENTATION_EVALUATION_FORM_ASSIGNMENT_ID)
    .map((e) => ({
      ...e,
      answers: e.id === PRESENTATION_EVALUATION_ID ? mockEvaluationAnswers : e.answers,
      finalGrade: FA8_COMPLETED_FINAL_GRADES[e.id] ?? e.finalGrade,
      generalFeedback: FA8_COMPLETED_FEEDBACK[e.id] ?? e.generalFeedback,
    }));
}
