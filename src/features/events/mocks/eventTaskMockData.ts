import type { ManualTask } from "@/features/tasks/types/task.types";

const daysFromNow = (days: number) =>
  new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();

const daysAgo = (days: number) =>
  new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

// assignees usam ActivityActor — mesmo tipo já validado em Activity, sem
// duplicar id+name+avatarUrl soltos. Ver tasks-rules.txt.
const maria = { id: "user-maria", name: "Maria Silva", username: "mariasilva" };
const joao = { id: "user-joao", name: "João Santos", username: "joaosantos" };
const ana = { id: "user-ana", name: "Ana Costa", username: "anacosta" };
const lucas = { id: "user-lucas", name: "Lucas Ferreira", username: "lucasferreira" };
const carla = { id: "user-carla", name: "Carla Lima", username: "carlalima" };
const roberto = { id: "user-roberto", name: "Roberto Alves", username: "robertoalves" };

export const mockEventTasks: ManualTask[] = [
  {
    id: "task-1",
    title: "Configurar formulário de avaliação dos trabalhos",
    description: "Criar e vincular formulário para avaliação dos projetos.",
    status: "todo",
    priority: "high",
    scope: "event",
    eventId: "evt-001",
    dueDate: daysFromNow(3),
    assignedBy: ana,
    assignees: [maria, joao, lucas, carla],
    createdAt: daysAgo(5),
  },
  {
    id: "task-2",
    title: "Revisar critérios de avaliação",
    description: "Validar e ajustar critérios com a comissão organizadora.",
    status: "todo",
    priority: "medium",
    scope: "event",
    eventId: "evt-001",
    dueDate: daysFromNow(6),
    assignedBy: ana,
    assignees: [joao, ana],
    createdAt: daysAgo(4),
  },
  {
    id: "task-3",
    title: "Publicar o evento para participantes",
    description: "Tornar o evento visível e enviar comunicado.",
    status: "todo",
    priority: "critical",
    scope: "event",
    eventId: "evt-001",
    related: { type: "event", id: "evt-001", label: "Evento" },
    dueDate: daysFromNow(10),
    assignedBy: ana,
    assignees: [carla],
    createdAt: daysAgo(3),
  },
  {
    id: "task-4",
    title: "Gerar relatório final do evento",
    description: "Compilar dados e gerar relatório consolidado.",
    status: "todo",
    priority: "medium",
    scope: "event",
    eventId: "evt-001",
    related: { type: "report", id: "rep-001", label: "Relatório final" },
    dueDate: daysFromNow(21),
    assignedBy: ana,
    assignees: [roberto],
    createdAt: daysAgo(2),
  },
  {
    id: "task-5",
    title: "Definir equipe de apoio",
    description: "Selecionar voluntários e distribuir funções.",
    status: "todo",
    priority: "low",
    scope: "event",
    eventId: "evt-001",
    dueDate: daysFromNow(4),
    assignedBy: ana,
    assignees: [maria, lucas],
    createdAt: daysAgo(6),
  },
  {
    id: "task-6",
    title: "Configurar recursos do evento",
    description: "Cadastrar recursos necessários e habilitar acessos.",
    status: "in_progress",
    priority: "medium",
    scope: "event",
    eventId: "evt-001",
    related: { type: "project", id: "proj-001", label: "Recursos" },
    dueDate: daysFromNow(7),
    assignedBy: ana,
    assignees: [carla, roberto]
      .concat([{ id: "user-extra-1", name: "Beatriz Campos" }])
      .concat([{ id: "user-extra-2", name: "Fernanda Rocha" }]),
    createdAt: daysAgo(1),
  },
  {
    id: "task-7",
    title: "Enviar lembrete de avaliação aos participantes",
    description: "Disparar lembrete automático sobre o prazo de avaliação.",
    status: "done",
    priority: "low",
    scope: "event",
    eventId: "evt-001",
    dueDate: daysFromNow(11),
    assignedBy: ana,
    assignees: [maria, joao, ana],
    confirmedBy: maria,
    createdAt: daysAgo(7),
  },
  {
    id: "task-8",
    title: "Encerrar período de avaliações",
    description: "Encerrar período de respostas dos formulários.",
    status: "blocked",
    priority: "high",
    scope: "event",
    eventId: "evt-001",
    related: { type: "evaluation", id: "eval-001", label: "Avaliações" },
    dueDate: daysFromNow(19),
    assignedBy: ana,
    assignees: [roberto, lucas],
    createdAt: daysAgo(2),
  },
];