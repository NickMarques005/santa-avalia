import { EditFormDetail } from "@/features/events/types/edit/resource/resource-overview.types";

const delay = (ms: number) => new Promise<void>((res) => setTimeout(res, ms));

const iso = (daysAgo: number, hour = 10) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
};

const EVENT_ID = "ev-feira-ciencias-2025";
const EVENT_NAME = "Feira de Ciências 2025";

// IDs batem com mockEditForms (eventResourcesMockData.ts) — mesmo formulário,
// visto na íntegra. Substituir por: GET /events/:eventId/forms/:formId
export const FORM_DETAILS_MOCK: EditFormDetail[] = [
  {
    id: "form-1",
    type: "event",
    title: "Formulário de Inscrição 2025",
    description: "Coleta de inscrições para o evento",
    fullDescription:
      "Formulário oficial de inscrição de projetos para a Feira de Ciências 2025 — coleta dados da equipe, resumo do projeto, disciplina relacionada e termo de aceite. Publicado e recebendo respostas.",
    eventId: EVENT_ID,
    eventName: EVENT_NAME,
    projectId: "proj-1",
    projectName: "Sistema de Gestão Acadêmica",
    isPublished: true,
    status: "published",
    formSnapshotUrl: "https://picsum.photos/seed/form-inscricao/500/650",
    sectionsCount: 4,
    fieldCount: 15,
    activeUsers: [
      { id: "u1", name: "Ana Clara Souza", avatar: "https://i.pravatar.cc/150?img=32", role: "administrador" },
    ],
    sections: [
      { id: "sec-1", title: "Dados da equipe", fieldCount: 5 },
      { id: "sec-2", title: "Resumo do projeto", fieldCount: 4 },
      { id: "sec-3", title: "Disciplina relacionada", fieldCount: 3 },
      { id: "sec-4", title: "Termo de aceite", fieldCount: 3 },
    ],
    createdAt: iso(70),
    updatedAt: iso(0, 5),
    createdBy: { id: "u1", role: "administrador", name: "Ana Clara Souza", avatar: "https://i.pravatar.cc/150?img=32" },
    responsesCount: 48,
  },
  {
    id: "form-2",
    type: "event",
    title: "Avaliação de Trabalhos",
    description: "Formulário de avaliação técnica dos projetos",
    fullDescription:
      "Formulário usado pela banca avaliadora para pontuar critérios técnicos e de apresentação dos projetos submetidos. Cada avaliador preenche uma instância por projeto.",
    eventId: EVENT_ID,
    eventName: EVENT_NAME,
    projectId: "proj-2",
    projectName: "App Mobile para Delivery",
    isPublished: true,
    status: "published",
    sectionsCount: 5,
    fieldCount: 18,
    activeUsers: [],
    sections: [
      { id: "sec-5", title: "Critérios técnicos", fieldCount: 8 },
      { id: "sec-6", title: "Apresentação", fieldCount: 4 },
      { id: "sec-7", title: "Inovação", fieldCount: 3 },
      { id: "sec-8", title: "Nota final e observações", fieldCount: 3 },
    ],
    createdAt: iso(65),
    updatedAt: iso(1),
    createdBy: { id: "u4", role: "administrador", name: "Rafael Costa", avatar: "https://i.pravatar.cc/150?img=15" },
    responsesCount: 20,
  },
  {
    id: "form-4",
    type: "event",
    title: "Submissão de Artigos",
    description: "Formulário para submissão de artigos científicos",
    fullDescription:
      "Coleta o artigo científico completo do projeto, incluindo resumo, palavras-chave, arquivo PDF e declaração de originalidade — usado para a etapa de publicação em anais.",
    eventId: EVENT_ID,
    eventName: EVENT_NAME,
    projectId: "proj-4",
    projectName: "E-commerce Platform",
    isPublished: true,
    status: "published",
    sectionsCount: 4,
    fieldCount: 16,
    activeUsers: [
      { id: "u5", name: "Fernanda Lima", avatar: "https://i.pravatar.cc/150?img=45", role: "gerente" },
    ],
    sections: [
      { id: "sec-9", title: "Dados do artigo", fieldCount: 6 },
      { id: "sec-10", title: "Resumo e palavras-chave", fieldCount: 4 },
      { id: "sec-11", title: "Arquivo do artigo", fieldCount: 2 },
      { id: "sec-12", title: "Declaração de originalidade", fieldCount: 4 },
    ],
    createdAt: iso(60),
    updatedAt: iso(6),
    createdBy: { id: "u5", role: "gerente", name: "Fernanda Lima", avatar: "https://i.pravatar.cc/150?img=45" },
    responsesCount: 15,
  },
];

/**
 * Busca por ID — usado na rota .../recursos/forms/:formId.
 * Substituir por: GET /events/:eventId/forms/:formId
 */
export async function mockFetchFormDetailById(id: string): Promise<EditFormDetail> {
  await delay(400);

  const found = FORM_DETAILS_MOCK.find((f) => f.id === id);
  if (!found) {
    throw new Error(`Formulário com ID "${id}" não encontrado.`);
  }

  return found;
}
