import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import type { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";

const CURRENT_USER = { id: "current-user", name: "Você" };

const statuses: EvaluationStatus[] = ["available", "in_progress", "paused", "completed", "not_evaluated", "no_show"];
const projects = ["Sistema de Reservas Online", "Aplicativo de Saúde Mental", "Robô Autônomo para Inspeção", "Website Portfólio Pessoal", "Sistema de Monitoramento IoT"];
const events = [
  { id: "evt-1", name: "Semana Acadêmica Unisanta" },
  { id: "evt-2", name: "Sketch Evento 1" },
];

function randomDateWithinDays(days: number, futureOnly = false): string {
  const now = Date.now();
  const offset = futureOnly ? Math.random() * days * 86_400_000 : (Math.random() - 0.5) * 2 * days * 86_400_000;
  return new Date(now + offset).toISOString();
}

// Mesma forma de dado da página global (BaseEvaluationItem), só que sempre
// com evaluator = usuário atual — aqui a filtragem por usuário já acontece
// na origem do mock; quando o backend existir, o endpoint correspondente
// (GET /evaluations/mine) já devolve só as avaliações do usuário logado.
export function generateMockMyEvaluations(count = 24): BaseEvaluationItem[] {
  const result: BaseEvaluationItem[] = [];

  for (let i = 0; i < count; i++) {
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const event = events[i % events.length];
    const isCompleted = status === "completed";

    result.push({
      id: `my-eval-${i}`,
      title: projects[i % projects.length],
      eventId: event.id,
      eventName: event.name,
      projectId: `proj-${i}`,
      projectName: projects[i % projects.length],
      eventEndDate: randomDateWithinDays(10, true),
      finalGrade: isCompleted ? Math.round(Math.random() * 100) / 10 : undefined,
      status,
      startedAt: status === "in_progress" || status === "paused" ? randomDateWithinDays(5) : undefined,
      updatedAt: randomDateWithinDays(10),
      evaluator: CURRENT_USER,
    });
  }

  return result;
}