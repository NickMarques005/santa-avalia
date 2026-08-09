import { EventActivity } from "@/features/activities/types/activity.types";

export const mockEditEventActivities: EventActivity[] = [
  {
    id: "evt-act-1",
    activityType: "event",
    kind: "project-created",
    scope: "project",
    eventId: "evt-001",
    message: "Novo projeto 'Sistema de Gestão Acadêmica' foi criado",
    actor: {
      id: "user-maria-silva",
      name: "Maria Silva",
      username: "mariasilva",
    },
    severity: "info",
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 min ago
    entity: {
      type: "project",
      label: "Sistema de Gestão Acadêmica",
    },
    resources: {
      projectId: "proj-001",
    },
  },
  {
    id: "evt-act-2",
    activityType: "event",
    kind: "evaluation-published",
    scope: "evaluation",
    eventId: "evt-001",
    message: "Avaliação 'Prova Final de Matemática' foi publicada",
    actor: {
      id: "user-joao-santos",
      name: "João Santos",
      username: "joaosantos",
    },
    severity: "warning",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2h ago
    entity: {
      type: "evaluation",
      label: "Prova Final de Matemática",
    },
    resources: {
      evaluationId: "eval-001",
      disciplineId: "disc-001",
    },
  },
  {
    id: "evt-act-3",
    activityType: "event",
    kind: "manage-user-added",
    scope: "manage-user",
    eventId: "evt-001",
    message: "Pedro Oliveira foi adicionado como membro do evento",
    actor: { id: "user-ana-costa", name: "Ana Costa", username: "anacosta" },
    severity: "info",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5h ago
    entity: {
      type: "manage-user",
      label: "Pedro Oliveira",
    },
  },
  {
    id: "evt-act-4",
    activityType: "event",
    kind: "form-submitted",
    scope: "form",
    eventId: "evt-001",
    message: "Formulário 'Inscrição Evento 2025' recebeu nova resposta",
    actor: {
      id: "user-lucas-ferreira",
      name: "Lucas Ferreira",
      username: "lucasferreira",
    },
    severity: "info",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    entity: {
      type: "form",
      label: "Inscrição Evento 2025",
    },
    resources: {
      formId: "form-001",
    },
  },
  {
    id: "evt-act-5",
    activityType: "event",
    kind: "form-builder-created",
    scope: "form-builder",
    eventId: "evt-001",
    message: "Novo construtor de formulário 'Template Avaliação' foi criado",
    actor: { id: "user-carla-lima", name: "Carla Lima", username: "carlalima" },
    severity: "info",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(), // 2 days ago
    entity: {
      type: "form-builder",
      label: "Template Avaliação",
    },
    resources: {
      formBuilderId: "builder-001",
    },
  },
  {
    id: "evt-act-7",
    activityType: "event",
    kind: "event-settings-updated",
    scope: "event-settings",
    eventId: "evt-001",
    message: "Configurações do evento foram atualizadas",
    actor: {
      id: "user-fernanda-rocha",
      name: "Fernanda Rocha",
      username: "fernandarocha",
    },
    severity: "warning",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(), // 5 days ago
    entity: {
      type: "event-settings",
      label: "Configurações Gerais",
    },
  },
  {
    id: "evt-act-8",
    activityType: "event",
    kind: "resource-uploaded",
    scope: "resource",
    eventId: "evt-001",
    message: "Novo recurso 'Manual do Participante.pdf' foi carregado",
    actor: {
      id: "user-gabriel-martins",
      name: "Gabriel Martins",
      username: "gabrielmartins",
    },
    severity: "info",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(), // 1 week ago
    entity: {
      type: "resource",
      label: "Manual do Participante.pdf",
    },
    resources: {
      resourceId: "res-001",
    },
  },
  {
    id: "evt-act-9",
    activityType: "event",
    kind: "report-generated",
    scope: "report",
    eventId: "evt-001",
    message: "Relatório 'Participação Mensal' foi gerado",
    // gerado pelo sistema — sem actor humano, sem username navegável
    severity: "info",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(), // 10 days ago
    entity: {
      type: "report",
      label: "Participação Mensal",
    },
    resources: {
      reportId: "rep-001",
    },
  },
  {
    id: "evt-act-10",
    activityType: "event",
    kind: "evaluation-created",
    scope: "evaluation",
    eventId: "evt-001",
    message: "Nova avaliação 'Quiz Rápido de História' foi criada",
    actor: {
      id: "user-paula-mendes",
      name: "Paula Mendes",
      username: "paulamendes",
    },
    severity: "info",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14).toISOString(), // 2 weeks ago
    entity: {
      type: "evaluation",
      label: "Quiz Rápido de História",
    },
    resources: {
      evaluationId: "eval-002",
      disciplineId: "disc-002",
    },
  },
  {
    id: "evt-act-11",
    activityType: "event",
    kind: "project-updated",
    scope: "project",
    eventId: "evt-001",
    message: "Projeto 'App Mobile Educacional' foi atualizado",
    actor: {
      id: "user-ricardo-souza",
      name: "Ricardo Souza",
      username: "ricardosouza",
    },
    severity: "info",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 20).toISOString(), // 20 days ago
    entity: {
      type: "project",
      label: "App Mobile Educacional",
    },
    resources: {
      projectId: "proj-002",
    },
  },
  {
    id: "evt-act-12",
    activityType: "event",
    kind: "manage-user-role-changed",
    scope: "manage-user",
    eventId: "evt-001",
    message: "Beatriz Campos teve sua função alterada para Coordenador",
    actor: { id: "user-admin", name: "Administrador", username: "admin" },
    severity: "warning",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 25).toISOString(), // 25 days ago
    entity: {
      type: "manage-user",
      label: "Beatriz Campos",
    },
  },
];

// Função utilitária para gerar mais atividades para teste
export function generateMockEditEventActivities(
  count: number,
): EventActivity[] {
  const activities: EventActivity[] = [];
  const kinds: EventActivity["kind"][] = [
    "project-created",
    "evaluation-published",
    "form-submitted",
    "event-settings-updated",
  ];
  const names = ["João", "Maria", "Pedro", "Ana", "Lucas", "Carla", "Roberto"];

  for (let i = 0; i < count; i++) {
    const kind = kinds[Math.floor(Math.random() * kinds.length)];
    const scope = kind.split("-")[0] as EventActivity["scope"];
    const daysAgo = Math.floor(Math.random() * 60);
    const actorName = names[Math.floor(Math.random() * names.length)];

    activities.push({
      id: `evt-act-gen-${i}`,
      activityType: "event",
      kind,
      scope,
      eventId: "evt-001",
      message: `Atividade de teste #${i + 1}`,
      actor: {
        id: `user-${actorName.toLowerCase()}-${i}`,
        name: actorName,
        username: `${actorName.toLowerCase()}${i}`,
      },
      severity: Math.random() > 0.8 ? "warning" : "info",
      createdAt: new Date(
        Date.now() - 1000 * 60 * 60 * 24 * daysAgo,
      ).toISOString(),
      entity: {
        type: scope,
        label: `Item ${i + 1}`,
      },
    });
  }

  return activities;
}
