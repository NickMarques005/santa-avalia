// mocks/mockEventsApp.ts
import { AppEventItem } from "@/shared/types/features/event/event.item.types";

export const mockAvailableEvents: AppEventItem[] = [
  // 1. Organizador (todas as permissões via isOrganizer, flags individuais
  //    também true para refletir o que o backend mandaria de verdade)
  {
    id: "evt-001",
    name: "Semana de Tecnologia e Inovação 2025",
    slug: "semana-tecnologia-inovacao-2025",
    status: "upcoming",
    isPublished: true,
    imageUrl:
      "https://imgs.search.brave.com/mmrflmywJjsWnmSyl_LsGsRK0uFX4X_A2TiL_c8Zdn4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvODg3/NjgwNDkyL3Bob3Rv/L3Zpc2l0b3JzLWFt/b25nLXRoZS1zdGFu/ZHMtb2YtY29tcGFu/aWVzLmpwZz9zPTYx/Mng2MTImdz0wJms9/MjAmYz14VXpGVjBp/SDlIcUFrdnZSWHRr/dHNyNEFHb2FwMzF0/M3hFaTAwaDB1NTZZ/PQ",
    startDate: "2025-10-15",
    endDate: "2025-10-18",
    locationName: "Centro de Convenções",
    projectCount: 3,
    memberCount: 5,
    memberAvatars: [
      {
        id: "usr-01",
        name: "Ana Costa",
        avatar: "https://i.pravatar.cc/150?img=25",
      },
      { id: "usr-02", name: "Bruno Lima", avatar: undefined },
    ],
    updatedAt: "2025-09-20T14:30:00Z",
    isEventMember: true,
    isUserOrganizer: true,
    canEditEvent: true,
    canManageMembers: true,
    canPublish: true,
    canManageSettings: true,
    canModerateChat: true,
    canExportData: true,
  },

  // 2. Membro comum, SEM nenhuma permissão de gestão — só "Colaborar" e
  //    "Ver Conversas" devem aparecer.
  {
    id: "evt-002",
    name: "Hackathon Regional 2025",
    slug: "hackathon-regional-2025",
    status: "upcoming",
    isPublished: true,
    imageUrl: null,
    startDate: "2025-11-05",
    endDate: "2025-11-07",
    locationName: "Campus Universitário",
    projectCount: 2,
    memberCount: 3,
    memberAvatars: [{ id: "usr-06", name: "Carla Souza", avatar: undefined }],
    updatedAt: "2025-09-22T09:15:00Z",
    isEventMember: true,
    isUserOrganizer: false,
    canEditEvent: false,
    canManageMembers: false,
    canPublish: false,
    canManageSettings: false,
    canModerateChat: false,
    canExportData: false,
  },

  // 3. Visitante puro, evento FECHADO (sem allowsDirectJoin nem
  //    isOpenForRegistration) — só "Visualizar Evento" deve aparecer,
  //    nenhuma opção de entrada.
  {
    id: "evt-003",
    name: "Congresso de Educação Digital",
    slug: "congresso-educacao-digital",
    status: "upcoming",
    isPublished: true,
    imageUrl:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=860&q=80",
    startDate: "2025-10-25",
    endDate: "2025-10-27",
    locationName: "Auditório Principal",
    projectCount: 4,
    memberCount: 4,
    memberAvatars: [
      { id: "usr-09", name: "Diego Alves", avatar: undefined },
      {
        id: "usr-10",
        name: "Elaine Rocha",
        avatar: "https://i.pravatar.cc/150?img=31",
      },
    ],
    updatedAt: "2025-09-21T16:45:00Z",
    isEventMember: false,
    isUserOrganizer: false,
    allowsDirectJoin: false,
    isOpenForRegistration: false,
  },

  // 4. Visitante, evento com JOIN DIRETO habilitado — deve aparecer
  //    "Entrar no Evento", não "Solicitar Participação".
  {
    id: "evt-004",
    name: "Workshop de Design Thinking",
    slug: "workshop-design-thinking",
    status: "upcoming",
    isPublished: true,
    imageUrl: null,
    startDate: "2025-10-12",
    endDate: null,
    locationName: "Sala de Inovação",
    projectCount: 1,
    memberCount: 2,
    memberAvatars: [
      {
        id: "usr-13",
        name: "Felipe Martins",
        avatar: "https://i.pravatar.cc/150?img=10",
      },
    ],
    updatedAt: "2025-09-19T11:20:00Z",
    isEventMember: false,
    isUserOrganizer: false,
    allowsDirectJoin: true,
    isOpenForRegistration: true,
  },

  // 5. Membro com permissão GRANULAR PARCIAL: só canModerateChat true,
  //    o resto false. Caso real de "Avaliador" com algum extra pontual
  //    — cobre o cenário que a matriz da imagem mostra (cada papel com
  //    um subconjunto diferente de permissões, não tudo-ou-nada).
  {
    id: "evt-005",
    name: "Feira de Ciências e Robótica",
    slug: "feira-ciencias-robotica",
    status: "upcoming",
    isPublished: true,
    imageUrl:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=860&q=80",
    startDate: "2025-11-20",
    endDate: "2025-11-22",
    locationName: "Ginásio Municipal",
    projectCount: 3,
    memberCount: 6,
    memberAvatars: [
      { id: "usr-15", name: "Gabriela Nunes", avatar: undefined },
      {
        id: "usr-16",
        name: "Henrique Dias",
        avatar: "https://i.pravatar.cc/150?img=12",
      },
    ],
    updatedAt: "2025-09-23T10:00:00Z",
    isEventMember: true,
    isUserOrganizer: false,
    canEditEvent: false,
    canManageMembers: false,
    canPublish: false,
    canManageSettings: false,
    canModerateChat: true,
    canExportData: false,
  },

  // 6. Visitante, evento com SOLICITAÇÃO ABERTA mas SEM join direto —
  //    deve aparecer "Solicitar Participação", não "Entrar no Evento".
  {
    id: "evt-006",
    name: "Simpósio de Inteligência Artificial",
    slug: "simposio-inteligencia-artificial",
    status: "upcoming",
    isPublished: true,
    imageUrl: null,
    startDate: "2025-12-01",
    endDate: "2025-12-03",
    locationName: "Hotel e Centro de Eventos",
    projectCount: 4,
    memberCount: 3,
    memberAvatars: [{ id: "usr-21", name: "Igor Tavares", avatar: undefined }],
    updatedAt: "2025-09-24T15:30:00Z",
    isEventMember: false,
    isUserOrganizer: false,
    allowsDirectJoin: false,
    isOpenForRegistration: true,
  },

  // 7. Membro com permissão GRANULAR PARCIAL DIFERENTE: canEditEvent +
  //    canManageSettings true, mas SEM canManageMembers nem
  //    canModerateChat. Garante que "Editar Evento" e "Configurações"
  //    aparecem isolados das outras opções de gestão.
  {
    id: "evt-007",
    name: "Meetup de Desenvolvedores",
    slug: "meetup-desenvolvedores",
    status: "upcoming",
    isPublished: true,
    imageUrl:
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=860&q=80",
    startDate: "2025-10-08",
    endDate: null,
    locationName: "Coworking Tech Hub",
    projectCount: 1,
    memberCount: 4,
    memberAvatars: [
      { id: "usr-24", name: "Júlia Pires", avatar: undefined },
      { id: "usr-25", name: "Kleber Souza", avatar: undefined },
    ],
    updatedAt: "2025-09-18T12:00:00Z",
    isEventMember: true,
    isUserOrganizer: false,
    canEditEvent: true,
    canManageMembers: false,
    canPublish: false,
    canManageSettings: true,
    canModerateChat: false,
    canExportData: false,
  },

  // 8. Visitante, evento com AMBAS as flags true (allowsDirectJoin E
  //    isOpenForRegistration) — testa que join direto tem prioridade
  //    sobre solicitação quando os dois estão habilitados ao mesmo tempo.
  {
    id: "evt-008",
    name: "Conferência de Sustentabilidade",
    slug: "conferencia-sustentabilidade",
    status: "upcoming",
    isPublished: true,
    imageUrl: null,
    startDate: "2025-11-10",
    endDate: "2025-11-11",
    locationName: "Parque Ecológico",
    projectCount: 2,
    memberCount: 3,
    memberAvatars: [
      { id: "usr-28", name: "Larissa Mendes", avatar: undefined },
    ],
    updatedAt: "2025-09-25T14:15:00Z",
    isEventMember: false,
    isUserOrganizer: false,
    allowsDirectJoin: true,
    isOpenForRegistration: true,
  },

  // 9. Organizador de evento em DRAFT (não publicado) — garante que a
  //    visibilidade das opções de gestão independe de isPublished/status.
  {
    id: "evt-009",
    name: "Maratona de Empreendedorismo",
    slug: "maratona-empreendedorismo",
    status: "draft",
    isPublished: false,
    imageUrl: null,
    startDate: "2025-12-15",
    endDate: "2025-12-16",
    locationName: "Incubadora de Startups",
    projectCount: 3,
    memberCount: 2,
    memberAvatars: [
      { id: "usr-31", name: "Marcelo Ferreira", avatar: undefined },
    ],
    updatedAt: "2025-09-26T16:00:00Z",
    isEventMember: true,
    isUserOrganizer: true,
    canEditEvent: true,
    canManageMembers: true,
    canPublish: true,
    canManageSettings: true,
    canModerateChat: true,
    canExportData: true,
  },

  // 10. Membro SEM nenhuma flag granular definida (undefined, não false)
  //     — garante que ausência de campo se comporta como "sem permissão",
  //     não como erro/undefined vazando pra UI.
  {
    id: "evt-010",
    name: "Festival de Games e E-sports",
    slug: "festival-games-esports",
    status: "upcoming",
    isPublished: true,
    imageUrl:
      "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=860&q=80",
    startDate: "2025-11-28",
    endDate: "2025-11-30",
    locationName: "Arena Digital",
    projectCount: 5,
    memberCount: 7,
    memberAvatars: [
      { id: "usr-33", name: "Natália Borges", avatar: undefined },
      { id: "usr-34", name: "Otávio Reis", avatar: undefined },
    ],
    updatedAt: "2025-09-27T13:45:00Z",
    isEventMember: true,
    isUserOrganizer: false,
  },

  // 11. Visitante de evento CANCELADO, sem inscrição aberta — caso de
  //     borda comum em produção: card aparece na listagem mas a ação
  //     de entrar não deveria existir mesmo que as flags estivessem true.
  {
    id: "evt-011",
    name: "Encontro de Robótica Educacional",
    slug: "encontro-robotica-educacional",
    status: "cancelled",
    isPublished: true,
    imageUrl: null,
    startDate: "2025-08-10",
    endDate: "2025-08-11",
    locationName: "Centro Cultural",
    projectCount: 0,
    memberCount: 2,
    memberAvatars: [],
    updatedAt: "2025-08-01T09:00:00Z",
    isEventMember: false,
    isUserOrganizer: false,
    allowsDirectJoin: false,
    isOpenForRegistration: false,
  },

  // 12. Organizador com TODAS as flags granulares ausentes (apenas
  //     isUserOrganizer: true) — cobre o caso real onde o backend confia
  //     só no papel "organizador" e não duplica cada flag individual.
  {
    id: "evt-012",
    name: "Olimpíada de Matemática Aplicada",
    slug: "olimpiada-matematica-aplicada",
    status: "in_progress",
    isPublished: true,
    imageUrl:
      "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=860&q=80",
    startDate: "2025-09-01",
    endDate: "2025-09-05",
    locationName: "Instituto de Ciências Exatas",
    projectCount: 6,
    memberCount: 9,
    memberAvatars: [
      { id: "usr-40", name: "Patrícia Gomes", avatar: undefined },
    ],
    updatedAt: "2025-09-28T08:30:00Z",
    isEventMember: true,
    isUserOrganizer: true,
  },
];
