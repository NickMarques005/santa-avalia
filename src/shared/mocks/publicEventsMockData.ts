import {
  CompletedPublicEventItem,
  InProgressPublicEventItem,
  UpcomingPublicEventItem,
} from "../../features/events/types/event.item.types";

// IDs no formato nanoid(8) — nunca expor o _id do MongoDB
// O slug é montado no frontend: buildSlug(event.name, event.id)

export const mockInProgressEvents: InProgressPublicEventItem[] = [
  {
    id: "a1b2c3d4",
    name: "Semana de Tecnologia e Inovação 2025",
    shortDescription:
      "Apresentações de projetos finais, palestras e workshops com foco em desenvolvimento de software e inteligência artificial.",
    imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    status: "in_progress",
    startDate: "2025-03-08T08:00:00",
    endDate: "2025-03-14T18:00:00",
    locationName: "Auditório Central — Bloco A",
    memberCount: 142,
  },
  {
    id: "e5f6g7h8",
    name: "Feira de Projetos — Engenharia Civil",
    shortDescription:
      "Exposição dos melhores projetos do semestre com avaliação por banca especializada.",
    imageUrl: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",
    status: "in_progress",
    startDate: "2025-03-10T09:00:00",
    endDate: "2025-03-12T17:00:00",
    locationName: "Ginásio Poliesportivo",
    memberCount: 89,
  },
  {
    id: "i9j0k1l2",
    name: "Mostra Cultural Interdisciplinar",
    shortDescription:
      "Arte, música e literatura em um evento que conecta diferentes cursos da instituição.",
    imageUrl: null,
    status: "in_progress",
    startDate: "2025-03-09T13:00:00",
    endDate: "2025-03-13T20:00:00",
    locationName: "Pátio Principal",
    memberCount: 210,
  },
  {
    id: "m3n4o5p6",
    name: "Hackathon Saúde Digital 2025",
    shortDescription:
      "48 horas de desenvolvimento intensivo com foco em soluções para a área da saúde.",
    imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80",
    status: "in_progress",
    startDate: "2025-03-07T18:00:00",
    endDate: "2025-03-09T18:00:00",
    locationName: "Lab de Informática — Bloco C",
    memberCount: 64,
  },
  {
    id: "q7r8s9t0",
    name: "Simpósio de Pesquisa Científica",
    shortDescription:
      "Apresentação de artigos e pôsteres científicos desenvolvidos por alunos de graduação e pós-graduação.",
    imageUrl: null,
    status: "in_progress",
    startDate: "2025-03-06T08:00:00",
    endDate: "2025-03-10T17:30:00",
    locationName: "Sala de Conferências — 3º andar",
    memberCount: 178,
  },
];

export const mockUpcomingEvents: UpcomingPublicEventItem[] = [
  {
    id: "u1v2w3x4",
    name: "Semana Acadêmica de Administração",
    shortDescription:
      "Palestras com executivos, cases de mercado e networking com profissionais da área.",
    imageUrl: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80",
    status: "upcoming",
    startDate: "2025-04-07T09:00:00",
    endDate: "2025-04-11T18:00:00",
    locationName: "Auditório Norte",
    memberCount: 0,
  },
  {
    id: "y5z6a7b8",
    name: "Workshop de UX & Design de Produto",
    shortDescription:
      "Imersão prática em pesquisa com usuários, prototipação e testes de usabilidade.",
    imageUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80",
    status: "upcoming",
    startDate: "2025-04-14T09:00:00",
    endDate: "2025-04-14T18:00:00",
    locationName: "Laboratório de Criatividade",
    memberCount: 0,
  },
  {
    id: "c9d0e1f2",
    name: "Jornada de Direito Constitucional",
    shortDescription:
      "Debates e mesas redondas com professores e juristas sobre temas contemporâneos.",
    imageUrl: null,
    status: "upcoming",
    startDate: "2025-04-22T14:00:00",
    endDate: "2025-04-24T18:00:00",
    locationName: "Sala de Julgamentos — Bloco D",
    memberCount: 0,
  },
  {
    id: "g3h4i5j6",
    name: "Festival de Startups Acadêmicas",
    shortDescription:
      "Pitches de projetos empreendedores com avaliação de investidores convidados.",
    imageUrl: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80",
    status: "upcoming",
    startDate: "2025-05-05T09:00:00",
    endDate: "2025-05-07T20:00:00",
    locationName: "Auditório Central — Bloco A",
    memberCount: 0,
  },
  {
    id: "k7l8m9n0",
    name: "Semana de Psicologia e Saúde Mental",
    shortDescription:
      "Rodas de conversa, oficinas terapêuticas e atendimentos abertos à comunidade.",
    imageUrl: "https://images.unsplash.com/photo-1573497491765-dccce02b29df?w=800&q=80",
    status: "upcoming",
    startDate: "2025-05-12T08:30:00",
    endDate: "2025-05-16T17:00:00",
    locationName: "Centro de Convivência",
    memberCount: 0,
  },
  {
    id: "o1p2q3r4",
    name: "Olimpíada de Matemática Institucional",
    shortDescription:
      "Competição aberta para alunos de todos os cursos com premiação para os melhores colocados.",
    imageUrl: null,
    status: "upcoming",
    startDate: "2025-05-20T09:00:00",
    endDate: "2025-05-20T17:00:00",
    locationName: "Bloco B — Salas 201 a 210",
    memberCount: 0,
  },
];

export const mockCompletedPublicEvents: CompletedPublicEventItem[] = [
  {
    id: "s5t6u7v8",
    name: "Semana de TI 2024 — 2º Semestre",
    shortDescription:
      "Maratona de projetos e apresentações técnicas com foco em redes, segurança e cloud.",
    imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80",
    status: "completed",
    startDate: "2024-11-18T08:00:00",
    endDate: "2024-11-22T18:00:00",
    locationName: "Auditório Central — Bloco A",
    memberCount: 198,
    projectCount: 34,
  },
  {
    id: "w9x0y1z2",
    name: "Mostra de Projetos — Arquitetura e Urbanismo",
    shortDescription:
      "Exposição dos trabalhos finais do curso com maquetes, plantas e apresentações digitais.",
    imageUrl: null,
    status: "completed",
    startDate: "2024-11-04T09:00:00",
    endDate: "2024-11-08T17:00:00",
    locationName: "Galeria de Exposições",
    memberCount: 76,
    projectCount: 22,
  },
  {
    id: "a3b4c5d6",
    name: "Hackathon Energia Sustentável",
    shortDescription:
      "Desafio de 36 horas para desenvolver soluções tecnológicas voltadas à sustentabilidade energética.",
    imageUrl: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80",
    status: "completed",
    startDate: "2024-10-11T18:00:00",
    endDate: "2024-10-13T06:00:00",
    locationName: "Lab de Inovação",
    memberCount: 55,
    projectCount: 12,
  },
  {
    id: "e7f8g9h0",
    name: "Congresso Acadêmico Interdisciplinar",
    shortDescription:
      "Publicação e apresentação de artigos científicos de todas as áreas do conhecimento.",
    imageUrl: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80",
    status: "completed",
    startDate: "2024-09-23T08:00:00",
    endDate: "2024-09-25T18:00:00",
    locationName: "Centro de Eventos",
    memberCount: 312,
    projectCount: 87,
  },
  {
    id: "i1j2k3l4",
    name: "Feira de Profissões 2024",
    shortDescription:
      "Evento aberto à comunidade para apresentação dos cursos e carreiras da instituição.",
    imageUrl: null,
    status: "completed",
    startDate: "2024-09-02T10:00:00",
    endDate: "2024-09-04T18:00:00",
    locationName: "Pátio Principal",
    memberCount: 430,
    projectCount: 0,
  },
  {
    id: "m5n6o7p8",
    name: "Semana de Enfermagem — Práticas Clínicas",
    shortDescription:
      "Oficinas, simulações e apresentação de casos clínicos desenvolvidos ao longo do semestre.",
    imageUrl: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&q=80",
    status: "completed",
    startDate: "2024-08-12T08:00:00",
    endDate: "2024-08-16T17:00:00",
    locationName: "Laboratório de Saúde — Bloco E",
    memberCount: 103,
    projectCount: 18,
  },
  {
    id: "q9r0s1t2",
    name: "Workshop de Fotografia e Comunicação Visual",
    shortDescription:
      "Imersão prática com fotógrafos profissionais e exposição dos trabalhos produzidos.",
    imageUrl: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&q=80",
    status: "completed",
    startDate: "2024-07-08T13:00:00",
    endDate: "2024-07-10T18:00:00",
    locationName: "Estúdio de Comunicação",
    memberCount: 44,
    projectCount: 9,
  },
  {
    id: "u3v4w5x6",
    name: "Torneio Interno de Debates Acadêmicos",
    shortDescription:
      "Competição de oratória e argumentação entre equipes de diferentes cursos.",
    imageUrl: null,
    status: "completed",
    startDate: "2024-06-17T14:00:00",
    endDate: "2024-06-18T18:00:00",
    locationName: "Auditório Norte",
    memberCount: 67,
    projectCount: 0,
  },
  {
    id: "y7z8a9b0",
    name: "Semana de TI 2024 — 1º Semestre",
    shortDescription:
      "Apresentação dos projetos integradores com foco em desenvolvimento web e mobile.",
    imageUrl: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&q=80",
    status: "completed",
    startDate: "2024-05-20T08:00:00",
    endDate: "2024-05-24T18:00:00",
    locationName: "Auditório Central — Bloco A",
    memberCount: 187,
    projectCount: 41,
  },
  {
    id: "c1d2e3f4",
    name: "Encontro de Egressos e Mercado de Trabalho",
    shortDescription:
      "Ex-alunos compartilham experiências profissionais e dicas para quem está ingressando no mercado.",
    imageUrl: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80",
    status: "completed",
    startDate: "2024-04-10T18:00:00",
    endDate: "2024-04-10T22:00:00",
    locationName: "Auditório Central — Bloco A",
    memberCount: 256,
    projectCount: 0,
  },
];