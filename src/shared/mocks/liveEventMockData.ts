// liveEventMockData.ts
import type { AcademicEvent } from "@/shared/types/features/event/event.types";

export const mockLiveEvent: AcademicEvent = {
  id: "evt-live-1",
  name: "Feira de Ciências e Tecnologia 2025",
  slug: "feira-ciencias-tech-2025",
  shortDescription:
    "Mostra de projetos inovadores de alunos do ensino médio e superior",
  description:
    "A Feira de Ciências e Tecnologia 2025 é um evento anual que reúne os melhores projetos desenvolvidos por estudantes. Com foco em inovação, sustentabilidade e impacto social, a feira promove a troca de conhecimentos e o desenvolvimento de soluções criativas para problemas reais.",

  period: {
    startDate: new Date("2025-01-08T08:00:00").toISOString(),
    endDate: new Date("2025-01-10T18:00:00").toISOString(),
    timezone: "America/Sao_Paulo",
    slots: []
  },

  location: {
    name: "Centro de Convenções Tech Hub",
    address: "Av. Paulista, 1000 - Bela Vista, São Paulo - SP",
    latitude: -23.561414,
    longitude: -46.65649,
  },

  image: {
    url: "https://picsum.photos/seed/event-live/1200/600",
    imageId: "img-evt-live-1",
  },

  organizerIds: ["org-1", "org-2"],
  memberIds: [
    "u1",
    "u2",
    "u3",
    "u4",
    "u5",
    "u6",
    "u7",
    "u8",
    "u9",
    "u10",
    "u11",
    "u12",
    "u13",
    "u14",
  ],
  conversationIds: ["conv-general-1", "conv-organizers-1"],

  disciplineIds: [
    "disc-prog",
    "disc-db",
    "disc-mobile",
    "disc-ux",
    "disc-marketing",
    "disc-sustain",
    "disc-gestao",
    "disc-iot",
    "disc-ia",
    "disc-blockchain",
  ],

  projectIds: [
    "live-proj-1",
    "live-proj-2",
    "live-proj-3",
    "live-proj-4",
    "live-proj-5",
    "live-proj-6",
    "live-proj-7",
    "live-proj-8",
  ],

  settings: {
    visibility: "public",

    roles: {
      organizador: {
        canEditEvent: true,
        canManageMembers: true,
        canPublish: true,
        canManageSettings: true,
        canGrade: true,
        canModerateChat: true,
        canInviteGuests: true,
        canViewActivities: true,
        canExportData: true,
      },
      avaliador: {
        canEditEvent: false,
        canManageMembers: false,
        canPublish: false,
        canManageSettings: false,
        canGrade: true,
        canModerateChat: false,
        canInviteGuests: false,
        canViewActivities: true,
        canExportData: false,
      },
    },

    chat: {
      enabled: true,
      retentionDays: 30,
      moderationEnabled: true,
    },

    registration: {
      enabled: true,
      requireApproval: false,
      maxParticipants: 100,
      registrationDeadline: new Date("2025-01-07T23:59:59").toISOString(),
    },

    notifications: {
      emailOnRegistration: true,
      emailOnProjectSubmission: true,
      notifyRoles: ["organizador", "avaliador"],
      pushEnabled: true,
      digestFrequency: "immediate",
    },

    evaluation: {
      anonymous: false,
      multipleRounds: 2,
      feedbackVisibleToPublic: true,
    },

    submissions: {
      allowEditsAfterDeadline: false,
    },

    formBuilder: {
      requiredFields: ["grade", "feedback"],
      allowEditsAfterSubmit: false,
      maxCollaboratorsPerBuild: 3,
    },

    feedback: {
      enabled: true,
      resultsVisibleToAllEvaluators: true,
      allowPublicComments: false,
      anonymousFeedback: false,
    },

    collaboration: {
      presenceEnabled: true,
      showCursors: true,
    },
  },

  isPublished: true,
  publishedAt: new Date("2025-01-05T10:00:00").toISOString(),
  status: "in_progress",

  members: [
    {
      id: "u1",
      name: "Maria Silva",
      email: "maria.silva@escola.com",
      avatar: "https://i.pravatar.cc/150?img=1",
      isOrganizer: false,
      username: "maria.silva",
      role: "gerente"
    },
    {
      id: "u2",
      name: "João Santos",
      email: "joao.santos@escola.com",
      avatar: "https://i.pravatar.cc/150?img=2",
      isOrganizer: false,
      username: "joao.santos",
      role: "avaliador"
    },
    {
      id: "org-1",
      name: "Prof. Carlos Mendes",
      email: "carlos.mendes@escola.com",
      avatar: "https://i.pravatar.cc/150?img=20",
      isOrganizer: true,
      username: "prof.carlos.mendes",
      role: "gerente"
    },
    {
      id: "org-2",
      name: "Profa. Ana Paula",
      email: "ana.paula@escola.com",
      avatar: "https://i.pravatar.cc/150?img=21",
      isOrganizer: true,
      username: "profa.ana.paula",
      role: "administrador"
    },
  ],

  organizers: [
    {
      id: "org-1",
      name: "Prof. Carlos Mendes",
      email: "carlos.mendes@escola.com",
      avatar: "https://i.pravatar.cc/150?img=20",
      isOrganizer: true,
      username: "prof.carlos.mendes",
      role: "gerente"
    },
    {
      id: "org-2",
      name: "Profa. Ana Paula",
      email: "ana.paula@escola.com",
      avatar: "https://i.pravatar.cc/150?img=21",
      isOrganizer: true,
      username: "profa.ana.paula",
      role: "administrador"
    },
  ],

  createdAt: new Date("2024-12-01T10:00:00").toISOString(),
  updatedAt: new Date("2025-01-09T16:30:00").toISOString(),
};

export const makeEventMockWithSlug = (slug?: string): AcademicEvent => {
  if (!slug || slug === mockLiveEvent.slug) {
    return mockLiveEvent;
  }

  // Se o slug não corresponder, retorna um evento genérico
  return {
    ...mockLiveEvent,
    id: `evt-${slug}`,
    slug,
    name: `Evento: ${slug}`,
  };
};

export const mockFetchLiveEvent = async (
  slug: string
): Promise<AcademicEvent> => {
  // Simula delay de rede
  await new Promise((r) => setTimeout(r, 600));

  if (slug === mockLiveEvent.slug) {
    return mockLiveEvent;
  }

  throw new Error("Evento não encontrado");
};
