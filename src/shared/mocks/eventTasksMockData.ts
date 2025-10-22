import { AppTask } from "@/shared/types/features/task/task.types";

export const mockEventTasks: AppTask[] = [
  {
    id: "et-001",
    title: "Publicar projeto piloto",
    description: "Publicar o projeto do participante no painel do evento.",
    checklist: [],
    dueDate: "2025-06-12T16:00:00.000Z",
    createdAt: "2025-06-01T09:00:00.000Z",
    completed: false,
    priority: "high",
    status: "in_progress",
    related: { type: "project", id: "p1", label: "Projeto Piloto" },
    scope: "event",
    tags: ["publicação", "evento-x"],
    eventId: "68867204dddbad4223d8fb01"
  },
  {
    id: "et-002",
    title: "Coletar avaliações finais",
    description: "Aguardar término das avaliações pelos avaliadores.",
    checklist: [],
    dueDate: "2025-06-13T12:00:00.000Z",
    createdAt: "2025-06-02T10:30:00.000Z",
    completed: true,
    priority: "critical",
    status: "done",
    related: { type: "evaluation", id: "ev1", label: "Avaliações — Sessão A" },
    scope: "event",
    tags: ["avaliação"],
    eventId: "68867204dddbad4223d8fb01"
  },
  {
    id: "et-003",
    title: "Gerar relatório consolidado",
    description: "Geração automática do PDF com resultados do evento.",
    checklist: [],
    dueDate: null,
    createdAt: "2025-06-03T08:00:00.000Z",
    completed: false,
    priority: "medium",
    status: "todo",
    related: { type: "report", id: "r1", label: "Relatório Final" },
    scope: "event",
    tags: ["relatório", "automático"],
    eventId: "68867204dddbad4223d8fb01"
  },
  {
    id: "et-004",
    title: "Publicar formulário de feedback",
    description: "Formulário para participantes enviarem feedback pós-evento.",
    checklist: [],
    dueDate: "2025-06-10T08:00:00.000Z",
    createdAt: "2025-06-01T12:00:00.000Z",
    completed: true,
    priority: "low",
    status: "done",
    related: { type: "form", id: "f1", label: "Feedback Pós-Evento" },
    scope: "event",
    tags: ["formulário"],
    eventId: "68867204dddbad4223d8fb02"
  },
];
