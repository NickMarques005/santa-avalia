import type { ManualTask, ManualTaskStatus, TaskPriority, TaskRelatedType } from "@/features/tasks/types/task.types";

const events = [
  { id: "evt-1", label: "Evento Científico 2025" },
  { id: "evt-2", label: "Mostra de Inovação 2025" },
  { id: "evt-3", label: "Semana Acadêmica 2025" },
  { id: "evt-4", label: "Feira de Sustentabilidade 2025" },
  { id: "evt-5", label: "Hackathon Unisanta 2025" },
];

const assignees = [
  { id: "user-1", name: "Marina Alves", avatarUrl: "" },
  { id: "user-2", name: "Rafael Souza", avatarUrl: "" },
  { id: "user-3", name: "Beatriz Lima", avatarUrl: "" },
  { id: "user-4", name: "Carlos Eduardo", avatarUrl: "" },
];

const taskTemplates: { title: string; description: string; relatedType: TaskRelatedType; relatedLabel: string }[] = [
  { title: "Revisar critérios de avaliação", description: "Validar e ajustar critérios com a comissão.", relatedType: "evaluation", relatedLabel: "Avaliação" },
  { title: "Configurar formulário de avaliação", description: "Criar e vincular formulário para avaliação dos projetos.", relatedType: "form", relatedLabel: "Formulários" },
  { title: "Publicar o evento para participantes", description: "Tornar o evento visível e enviar comunicado.", relatedType: "event", relatedLabel: "Divulgação" },
  { title: "Definir equipe de apoio", description: "Selecionar voluntários e distribuir funções.", relatedType: "project", relatedLabel: "Operacional" },
  { title: "Enviar lembrete de avaliação aos participantes", description: "Disparar lembrete automático sobre o prazo de avaliação.", relatedType: "evaluation", relatedLabel: "Comunicação" },
  { title: "Consolidar resultados preliminares", description: "Reunir dados parciais das avaliações recebidas.", relatedType: "report", relatedLabel: "Relatórios" },
  { title: "Preparar apresentação dos finalistas", description: "Criar apresentação para o evento final.", relatedType: "project", relatedLabel: "Apresentação" },
  { title: "Confirmar palestrantes", description: "Entrar em contato e confirmar presença.", relatedType: "event", relatedLabel: "Palestrantes" },
  { title: "Organizar espaço e equipamentos", description: "Reservar salas, montar estrutura e testar equipamentos.", relatedType: "project", relatedLabel: "Logística" },
  { title: "Revisar identidade visual do evento", description: "Verificar banners, apresentações e materiais gráficos.", relatedType: "form-builder", relatedLabel: "Design" },
];

const STATUS_VALUES: ManualTaskStatus[] = ["todo", "in_progress", "blocked", "done", "cancelled"];
const PRIORITY_VALUES: TaskPriority[] = ["low", "medium", "high", "critical"];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickMany<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function randomDate(daysFromNow: number): string {
  const now = Date.now();
  return new Date(now + daysFromNow * 86_400_000).toISOString();
}

function randomCreatedAt(daysAgoMax: number): string {
  const now = Date.now();
  const offset = Math.random() * daysAgoMax * 86_400_000;
  return new Date(now - offset).toISOString();
}

export function generateMockEventTasks(count = 340): ManualTask[] {
  const result: ManualTask[] = [];

  for (let i = 0; i < count; i++) {
    const template = taskTemplates[i % taskTemplates.length];
    const event = pick(events);
    const status = pick(STATUS_VALUES);
    const priority = pick(PRIORITY_VALUES);
    const assigneeCount = 1 + Math.floor(Math.random() * 3);

    // dueDate: mistura atrasadas, hoje, próximas e sem prazo
    const dueRoll = Math.random();
    let dueDate: string | null;
    if (dueRoll < 0.1) dueDate = null;
    else if (dueRoll < 0.25) dueDate = randomDate(-Math.ceil(Math.random() * 5)); // atrasada
    else if (dueRoll < 0.35) dueDate = randomDate(0); // hoje
    else dueDate = randomDate(Math.ceil(Math.random() * 10)); // próximos dias

    result.push({
      id: `event-task-${i}`,
      title: template.title,
      description: template.description,
      status,
      priority,
      dueDate,
      scope: "event",
      event,
      eventId: event.id,
      related: {
        type: template.relatedType,
        id: `${template.relatedType}-${i}`,
        label: template.relatedLabel,
      },
      assignees: pickMany(assignees, assigneeCount),
      createdAt: randomCreatedAt(30),
      updatedAt: null,
    });
  }

  return result;
}

export const mockEventScopedTasks = generateMockEventTasks(340);