import { PublicEventDetails } from "@/shared/types/features/event/public-event.types";

// IDs devem bater exatamente com os do publicEventsMockData.ts
// Lookup: slug.split("-").at(-1) === event.id
const mockEventDetailsMap: Record<string, PublicEventDetails> = {
  a1b2c3d4: {
    id: "a1b2c3d4",
    name: "Semana de Tecnologia e Inovação 2025",
    status: "in_progress",
    shortDescription:
      "Apresentações de projetos finais, palestras e workshops com foco em desenvolvimento de software e inteligência artificial.",
    description:
      "A Semana de Tecnologia e Inovação 2025 é o maior evento do calendário acadêmico do curso de Tecnologia da Informação. Durante cinco dias, alunos de todos os semestres apresentam os projetos desenvolvidos ao longo do semestre para bancas compostas por professores e convidados do mercado.\n\nAlém das apresentações, a programação inclui palestras com engenheiros e desenvolvedores de empresas de referência, workshops práticos sobre Inteligência Artificial, DevOps e Segurança da Informação, e uma sessão de networking aberta a toda a comunidade acadêmica.\n\nA participação como espectador é aberta e gratuita. Alunos inscritos como apresentadores devem confirmar presença até 48 horas antes do início do evento.",
    imageUrl:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    startDate: "2025-03-08",
    endDate: "2025-03-14",
    period: {
      startDate: "2025-03-08",
      endDate: "2025-03-14",
      timezone: "America/Sao_Paulo",
      slots: [
        {
          id: "slot-1",
          recurrence: "daily",
          startTime: "08:00",
          endTime: "12:00",
          weekdays: [1, 2, 3, 4, 5],
          meta: { title: "Sessão Matutina — Apresentações" },
        },
        {
          id: "slot-2",
          recurrence: "daily",
          startTime: "14:00",
          endTime: "18:00",
          weekdays: [1, 2, 3, 4, 5],
          meta: { title: "Sessão Vespertina — Palestras e Workshops" },
        },
      ],
    },
    location: {
      name: "Universidade Santa Cecília — Unisanta",
      address: "Rua Oswaldo Cruz, 277 — Boqueirão, Santos/SP",
      latitude: -23.963992,
      longitude: -46.321454,
    },
    locationName: "Auditório Central — Bloco A",
    memberCount: 142,
    projectCount: 28,
    disciplineCount: 6,
    tags: ["Tecnologia", "Inovação", "IA", "Desenvolvimento"],
    organizers: [
      {
        id: "org-1",
        name: "Prof. Ricardo Mendes",
        username: "rmendes",
        role: "administrador",
        avatar: "https://i.pravatar.cc/150?img=11",
      },
      {
        id: "org-2",
        name: "Prof. Ana Carvalho",
        username: "acarvalho",
        role: "administrador",
        avatar: "https://i.pravatar.cc/150?img=5",
      },
    ],
    members: [
      {
        id: "m-1",
        name: "Lucas Ferreira",
        username: "lferreira",
        role: "gerente",
        avatar: "https://i.pravatar.cc/150?img=33",
      },
      {
        id: "m-2",
        name: "Julia Santos",
        username: "jsantos",
        role: "gerente",
        avatar: "https://i.pravatar.cc/150?img=47",
      },
      {
        id: "m-3",
        name: "Pedro Alves",
        username: "palves",
        role: "gerente",
        avatar: "https://i.pravatar.cc/150?img=52",
      },
      {
        id: "m-4",
        name: "Camila Rocha",
        username: "crocha",
        role: "gerente",
        avatar: "https://i.pravatar.cc/150?img=41",
      },
      {
        id: "m-5",
        name: "Diego Lima",
        username: "dlima",
        role: "gerente",
        avatar: "https://i.pravatar.cc/150?img=60",
      },
    ],
    isPublished: true,
  },

  m3n4o5p6: {
    id: "m3n4o5p6",
    name: "Hackathon Saúde Digital 2025",
    status: "in_progress",
    shortDescription:
      "48 horas de desenvolvimento intensivo com foco em soluções para a área da saúde.",
    description:
      "O Hackathon Saúde Digital 2025 desafia estudantes de TI, Design, Medicina e Enfermagem a construírem soluções tecnológicas para problemas reais da área da saúde em apenas 48 horas consecutivas.\n\nAs equipes são formadas por até 5 integrantes e cada time recebe acesso a mentores especializados nas áreas técnica e de saúde. Ao fim do prazo, os protótipos são avaliados por uma banca composta por professores e profissionais do setor.\n\nOs três primeiros colocados recebem premiação em dinheiro e a oportunidade de apresentar o projeto em um evento de inovação parceiro da instituição.",
    imageUrl:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80",
    startDate: "2025-03-07",
    endDate: "2025-03-09",
    period: {
      startDate: "2025-03-07",
      endDate: "2025-03-09",
      timezone: "America/Sao_Paulo",
      slots: [
        {
          id: "slot-1",
          recurrence: "single",
          date: "2025-03-07",
          startTime: "18:00",
          endTime: "23:59",
          meta: { title: "Abertura e formação de equipes" },
        },
        {
          id: "slot-2",
          recurrence: "single",
          date: "2025-03-08",
          startTime: "00:00",
          endTime: "23:59",
          meta: { title: "Desenvolvimento — dia completo" },
        },
        {
          id: "slot-3",
          recurrence: "single",
          date: "2025-03-09",
          startTime: "00:00",
          endTime: "18:00",
          meta: { title: "Apresentações finais e premiação" },
        },
      ],
    },
    location: { name: "Lab de Informática", address: "Bloco C — 2º andar" },
    locationName: "Lab de Informática — Bloco C",
    memberCount: 64,
    projectCount: 12,
    disciplineCount: 3,
    tags: ["Hackathon", "Saúde", "Tecnologia", "Inovação"],
    organizers: [
      {
        id: "org-3",
        name: "Prof. Marcos Oliveira",
        username: "moliveira",
        role: "administrador",
        avatar: "https://i.pravatar.cc/150?img=15",
      },
    ],
    members: [
      {
        id: "m-6",
        name: "Beatriz Costa",
        username: "bcosta",
        role: "gerente",
        avatar: "https://i.pravatar.cc/150?img=44",
      },
      {
        id: "m-7",
        name: "Rafael Torres",
        username: "rtorres",
        role: "gerente",
        avatar: "https://i.pravatar.cc/150?img=57",
      },
      {
        id: "m-8",
        name: "Fernanda Nunes",
        username: "fnunes",
        role: "gerente",
        avatar: "https://i.pravatar.cc/150?img=49",
      },
    ],
    isPublished: true,
  },

  u1v2w3x4: {
    id: "u1v2w3x4",
    name: "Semana Acadêmica de Administração",
    status: "upcoming",
    shortDescription:
      "Palestras com executivos, cases de mercado e networking com profissionais da área.",
    description:
      "A Semana Acadêmica de Administração é um evento anual organizado pelo Diretório Acadêmico do curso em parceria com a coordenação. Durante cinco dias, a programação reúne palestrantes de grandes empresas, rodas de conversa sobre carreira e uma feira de oportunidades com empresas parceiras.\n\nO evento é voltado principalmente para alunos de Administração, Ciências Econômicas e áreas correlatas, mas é aberto a toda a comunidade acadêmica.",
    imageUrl:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80",
    startDate: "2025-04-07",
    endDate: "2025-04-11",
    period: {
      startDate: "2025-04-07",
      endDate: "2025-04-11",
      timezone: "America/Sao_Paulo",
      slots: [
        {
          id: "slot-1",
          recurrence: "daily",
          startTime: "09:00",
          endTime: "12:30",
          weekdays: [1, 2, 3, 4, 5],
          meta: { title: "Palestras e painéis" },
        },
        {
          id: "slot-2",
          recurrence: "daily",
          startTime: "14:00",
          endTime: "18:00",
          weekdays: [1, 2, 3, 4, 5],
          meta: { title: "Workshops e networking" },
        },
      ],
    },
    location: {
      name: "Auditório Norte",
      address: "Campus Principal",
      latitude: -23.548,
      longitude: -46.638,
    },
    locationName: "Auditório Norte",
    memberCount: 0,
    projectCount: 0,
    disciplineCount: 4,
    tags: ["Administração", "Negócios", "Networking", "Palestras"],
    organizers: [
      {
        id: "org-4",
        name: "Prof. Silvia Monteiro",
        username: "smonteiro",
        role: "administrador",
        avatar: "https://i.pravatar.cc/150?img=9",
      },
    ],
    members: [],
    isPublished: true,
  },

  s5t6u7v8: {
    id: "s5t6u7v8",
    name: "Semana de TI 2024 — 2º Semestre",
    status: "completed",
    shortDescription:
      "Maratona de projetos e apresentações técnicas com foco em redes, segurança e cloud.",
    description:
      "A Semana de TI do 2º semestre de 2024 foi a maior edição do evento desde sua criação, reunindo 198 participantes e 34 projetos avaliados ao longo de cinco dias.\n\nA programação contou com trilhas temáticas sobre Redes e Infraestrutura, Segurança da Informação, Cloud Computing e Desenvolvimento de Software. Cada trilha incluiu apresentações de projetos de alunos e pelo menos uma palestra com um profissional convidado da área.\n\nO evento encerrou com uma cerimônia de reconhecimento dos melhores projetos por categoria, escolhidos por votação da banca avaliadora.",
    imageUrl:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80",
    startDate: "2024-11-18",
    endDate: "2024-11-22",
    period: {
      startDate: "2024-11-18",
      endDate: "2024-11-22",
      timezone: "America/Sao_Paulo",
      slots: [
        {
          id: "slot-1",
          recurrence: "daily",
          startTime: "08:00",
          endTime: "18:00",
          weekdays: [1, 2, 3, 4, 5],
          meta: { title: "Apresentações e palestras" },
        },
      ],
    },
    location: {
      name: "Auditório Central",
      address: "Bloco A — Campus Principal",
      latitude: -23.5505,
      longitude: -46.6333,
    },
    locationName: "Auditório Central — Bloco A",
    memberCount: 198,
    projectCount: 34,
    disciplineCount: 8,
    tags: ["TI", "Redes", "Cloud", "Segurança", "Desenvolvimento"],
    organizers: [
      {
        id: "org-1",
        name: "Prof. Ricardo Mendes",
        username: "rmendes",
        role: "administrador",
        avatar: "https://i.pravatar.cc/150?img=11",
      },
      {
        id: "org-5",
        name: "Prof. Luiz Barbosa",
        username: "lbarbosa",
        role: "administrador",
        avatar: "https://i.pravatar.cc/150?img=18",
      },
    ],
    members: [
      {
        id: "m-1",
        name: "Lucas Ferreira",
        username: "lferreira",
        role: "gerente",
        avatar: "https://i.pravatar.cc/150?img=33",
      },
      {
        id: "m-2",
        name: "Julia Santos",
        username: "jsantos",
        role: "gerente",
        avatar: "https://i.pravatar.cc/150?img=47",
      },
      {
        id: "m-9",
        name: "Thiago Braga",
        username: "tbraga",
        role: "gerente",
        avatar: "https://i.pravatar.cc/150?img=55",
      },
      {
        id: "m-10",
        name: "Larissa Pinto",
        username: "lpinto",
        role: "gerente",
        avatar: "https://i.pravatar.cc/150?img=38",
      },
      {
        id: "m-11",
        name: "Gabriel Souza",
        username: "gsouza",
        role: "gerente",
        avatar: "https://i.pravatar.cc/150?img=61",
      },
    ],
    isPublished: true,
  },
};

function makeFallbackEvent(id: string): PublicEventDetails {
  return {
    id,
    name: "Evento",
    status: "upcoming",
    shortDescription: "Detalhes do evento em breve.",
    description: null,
    imageUrl: null,
    startDate: null,
    endDate: null,
    period: null,
    location: null,
    locationName: null,
    memberCount: 0,
    projectCount: 0,
    disciplineCount: 0,
    tags: [],
    organizers: [],
    members: [],
    isPublished: false,
  };
}

/**
 * Fetch por ID público — usado com a rota /ver/:id/:slug.
 * O provider extrai params.id do React Router e passa direto aqui.
 * Substituir por: GET /api/events/public/:id
 */
export async function mockFetchPublicEventById(
  id: string,
): Promise<PublicEventDetails> {
  await new Promise((r) => setTimeout(r, 700));

  if (id === "not-found") throw new Error("Evento não encontrado.");

  return mockEventDetailsMap[id] ?? makeFallbackEvent(id);
}
