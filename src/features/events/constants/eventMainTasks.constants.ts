import { EventMainTask, EventTaskPhase, EventTimelineStepKey } from "@/shared/types/features/event/event-task.types";


export const EVENT_SETUP_TASKS: readonly EventMainTask[] = [
  { key: "basic_info", label: "Informações básicas", phase: 1 },
  { key: "members", label: "Membros e organizadores", phase: 1 },
  { key: "resources", label: "Recursos cadastrados", phase: 2 },
  { key: "forms", label: "Formulários criados", phase: 2 },
  { key: "evaluations", label: "Avaliações configuradas", phase: 2 },
  { key: "published", label: "Evento publicado", phase: 3 },
  { key: "responses", label: "Avaliações iniciadas", phase: 3 },
  { key: "closed", label: "Avaliações encerradas", phase: 4 },
  { key: "report", label: "Relatório gerado", phase: 4 },
] as const;

export const PHASE_LABELS: Record<EventTaskPhase, string> = {
  1: "Preparação",
  2: "Configuração",
  3: "Execução",
  4: "Conclusão",
};

export const TIMELINE_STEP_LABELS: Record<EventTimelineStepKey, string> = {
  created: "Criado",
  published: "Publicado",
  started: "Início",
  ended: "Encerrado",
};