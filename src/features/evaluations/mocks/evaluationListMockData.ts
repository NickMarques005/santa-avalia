import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import type { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";

const statuses: EvaluationStatus[] = ["available", "in_progress", "paused", "completed", "not_evaluated", "no_show"];
const projects = ["Sistema de Reservas Online", "App de Mobilidade Urbana", "Plataforma E-learning", "Fintech para Microempreendedores", "Sistema IoT Residencial"];
const events = [
  { id: "evt-1", name: "Feira de Projetos 2024" },
  { id: "evt-2", name: "Workshop de Inovação" },
  { id: "evt-3", name: "Demo Day Empreendedorismo" },
];
const evaluators = [
  { id: "user-1", name: "Marina Alves" },
  { id: "user-2", name: "Rafael Souza" },
  { id: "user-3", name: "Beatriz Lima" },
  { id: "user-4", name: "Carlos Eduardo" },
];

function randomDateWithinDays(days: number, futureOnly = false): string {
  const now = Date.now();
  const offset = futureOnly ? Math.random() * days * 86_400_000 : (Math.random() - 0.5) * 2 * days * 86_400_000;
  return new Date(now + offset).toISOString();
}

export function generateMockEvaluations(count = 182): BaseEvaluationItem[] {
  const result: BaseEvaluationItem[] = [];

  for (let i = 0; i < count; i++) {
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const event = events[i % events.length];
    const isCompleted = status === "completed";

    result.push({
      id: `eval-${i}`,
      title: `Avaliação ${i + 1} — ${projects[i % projects.length]}`,
      eventId: event.id,
      eventName: event.name,
      projectId: `proj-${i}`,
      projectName: projects[i % projects.length],
      eventEndDate: randomDateWithinDays(10, true),
      finalGrade: isCompleted ? Math.round(Math.random() * 100) / 10 : undefined,
      status,
      startedAt: status === "in_progress" || status === "paused" ? randomDateWithinDays(5) : undefined,
      updatedAt: randomDateWithinDays(10),
      evaluator: evaluators[i % evaluators.length],
    });
  }

  return result;
}