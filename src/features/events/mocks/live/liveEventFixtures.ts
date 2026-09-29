// Fixtures compartilhadas entre os mocks do Evento em Andamento — occurrences,
// form assignments e evaluations vivem aqui pra que o EventLiveData (header/
// calendário) e o agrupamento da aba Avaliações apontem exatamente pros mesmos
// registros (mesmos ids de Occurrence, mesmos projetos), sem duplicar dados
// que precisariam ficar sincronizados manualmente entre dois arquivos.
import type { Occurrence } from "@/shared/types/features/period/period.types";
import type { Project, ProjectGroupMember } from "@/features/projects/types/project.types";
import type { DisciplineItem } from "@/features/disciplines/types/discipline.types";
import type { FormAssignment } from "@/features/form/types/form-assignment.types";
import type { FormAssignedEvaluator } from "@/features/form/types/form-assigned-evaluator.types";
import type { Evaluation } from "@/features/evaluations/types/evaluation.types";
import type { ProjectSessionAssignment } from "@/features/events/types/edit/session/event-session.types";
import type { EventCompactMember } from "@/features/events/types/event.view.types";

export const MOCK_LIVE_EVENT_ID = "evt-live-1";
export const MOCK_LIVE_EVENT_SLUG = "feira-ciencias-tech-2025";

// Avaliador de referência pra testar manualmente "Minhas Avaliações" — o id
// do usuário logado de verdade não vai bater com nenhum evaluatorId aqui
// (dados 100% mocados), então esse é o id a usar caso queira forçar o filtro
// durante desenvolvimento (ex: chamando fetchLiveEventEvaluationGroups com
// evaluatorId: MOCK_CURRENT_EVALUATOR_ID diretamente).
export const MOCK_CURRENT_EVALUATOR_ID = "u1";

const HOUR = 60 * 60 * 1000;

export interface LiveEvaluatorIdentity {
  userId: string;
  name: string;
  avatarUrl?: string;
  role: FormAssignedEvaluator["role"];
}

export const LIVE_EVALUATORS: Record<string, LiveEvaluatorIdentity> = {
  u1: { userId: "u1", name: "Maria Silva", avatarUrl: "https://i.pravatar.cc/150?img=1", role: "avaliador" },
  u2: { userId: "u2", name: "João Santos", avatarUrl: "https://i.pravatar.cc/150?img=2", role: "avaliador" },
  u3: { userId: "u3", name: "Ana Costa", avatarUrl: "https://i.pravatar.cc/150?img=3", role: "avaliador" },
  u4: { userId: "u4", name: "Rafael Santos", avatarUrl: "https://i.pravatar.cc/150?img=12", role: "avaliador" },
  u5: { userId: "u5", name: "Juliana Costa", avatarUrl: "https://i.pravatar.cc/150?img=5", role: "avaliador" },
  u6: { userId: "u6", name: "Lucas Pereira", avatarUrl: "https://i.pravatar.cc/150?img=15", role: "avaliador" },
  "org-1": { userId: "org-1", name: "Prof. Carlos Mendes", avatarUrl: "https://i.pravatar.cc/150?img=20", role: "organizador" },
};

// Demais membros do evento (não avaliam nada nos fixtures) — só existem pra
// completar memberCount e dar volume ao AvatarGroup do header.
const LIVE_EXTRA_MEMBERS: EventCompactMember[] = [
  { id: "m7", name: "Beatriz Lima", avatar: "https://i.pravatar.cc/150?img=9" },
  { id: "m8", name: "Pedro Alves", avatar: "https://i.pravatar.cc/150?img=33" },
  { id: "m9", name: "Camila Rocha", avatar: "https://i.pravatar.cc/150?img=47" },
  { id: "m10", name: "Diego Martins", avatar: "https://i.pravatar.cc/150?img=52" },
  { id: "m11", name: "Fernanda Souza", avatar: "https://i.pravatar.cc/150?img=44" },
  { id: "m12", name: "Thiago Ribeiro", avatar: "https://i.pravatar.cc/150?img=59" },
  { id: "m13", name: "Larissa Gomes", avatar: "https://i.pravatar.cc/150?img=25" },
];

// Snapshot de presença (mesmo shape de EventPresenceUpdatePayload.onlineMembers).
// Juliana (u5) está avaliando mas fora do ar — cobre o estado "ausente" na
// lista "Quem está avaliando agora".
const LIVE_ONLINE_MEMBER_IDS = ["u1", "u2", "u3", "u4", "u6", "org-1", "m7", "m8", "m9"];

export function buildLiveMembers(): EventCompactMember[] {
  const evaluators = Object.values(LIVE_EVALUATORS).map((e) => ({ id: e.userId, name: e.name, avatar: e.avatarUrl }));
  return [...evaluators, ...LIVE_EXTRA_MEMBERS];
}

export function buildLiveOnlineMembers(): EventCompactMember[] {
  const byId = new Map(buildLiveMembers().map((m) => [m.id, m]));
  return LIVE_ONLINE_MEMBER_IDS.map((id) => byId.get(id)).filter((m): m is EventCompactMember => Boolean(m));
}

// Grade dos demais dias do evento (2 semanas, dia 0 = hoje, já coberto pelas
// occ-1..occ-6 acima). Cada entrada é {horário de início do dia, duração em
// horas, local} — sempre >= 2h, no máximo 3 por dia, e de propósito com
// alguns horários que SE SOBREPÕEM no mesmo dia (ex: -6h tem 09h-11h e
// 10h-12h30 rolando ao mesmo tempo em auditórios diferentes) pra exercitar o
// empilhamento automático de sessões concorrentes na timeline.
interface ExtraSessionSpec {
  startHour: number;
  durationHours: number;
  location: string;
}

const EXTRA_SESSION_DAYS: Record<number, ExtraSessionSpec[]> = {
  "-7": [
    { startHour: 9, durationHours: 2.5, location: "Auditório 1" },
    { startHour: 14, durationHours: 3, location: "Auditório 2" },
  ],
  "-6": [
    { startHour: 9, durationHours: 2, location: "Auditório 1" },
    { startHour: 10, durationHours: 2.5, location: "Auditório 3" },
    { startHour: 15, durationHours: 3, location: "Auditório 2" },
  ],
  "-5": [{ startHour: 13, durationHours: 3, location: "Auditório 1" }],
  "-4": [
    { startHour: 8.5, durationHours: 2, location: "Auditório 2" },
    { startHour: 11, durationHours: 2.5, location: "Auditório 1" },
  ],
  "-3": [
    { startHour: 9, durationHours: 3, location: "Auditório 1" },
    { startHour: 10.5, durationHours: 2.5, location: "Auditório 2" },
    { startHour: 14.5, durationHours: 3, location: "Auditório 3" },
  ],
  "-2": [
    { startHour: 9, durationHours: 2.5, location: "Auditório 2" },
    { startHour: 13, durationHours: 2.5, location: "Auditório 1" },
  ],
  "-1": [
    { startHour: 8, durationHours: 2.5, location: "Auditório 1" },
    { startHour: 9.5, durationHours: 2.5, location: "Auditório 2" },
    { startHour: 14, durationHours: 2.5, location: "Auditório 3" },
  ],
  "1": [
    { startHour: 9, durationHours: 2, location: "Auditório 1" },
    { startHour: 14, durationHours: 3, location: "Auditório 2" },
  ],
  "2": [
    { startHour: 9, durationHours: 3, location: "Auditório 2" },
    { startHour: 11, durationHours: 2.5, location: "Auditório 1" },
    { startHour: 15, durationHours: 3, location: "Auditório 3" },
  ],
  "3": [{ startHour: 10, durationHours: 3, location: "Auditório 1" }],
  "4": [
    { startHour: 8.5, durationHours: 2.5, location: "Auditório 2" },
    { startHour: 13.5, durationHours: 2.5, location: "Auditório 1" },
  ],
  "5": [
    { startHour: 9, durationHours: 2.5, location: "Auditório 1" },
    { startHour: 10.5, durationHours: 2.5, location: "Auditório 3" },
    { startHour: 14, durationHours: 3, location: "Auditório 2" },
  ],
  "6": [
    { startHour: 9, durationHours: 3, location: "Auditório 1" },
    { startHour: 14, durationHours: 2.5, location: "Auditório 2" },
  ],
};

// "G", "H", ..., "Z", "AA", "AB", ... — continua o rótulo alfabético das
// sessões de hoje (A..F) pros demais dias do evento.
function sessionLetter(index: number): string {
  let n = index;
  let label = "";
  while (n >= 0) {
    label = String.fromCharCode(65 + (n % 26)) + label;
    n = Math.floor(n / 26) - 1;
  }
  return label;
}

function periodLabel(startHour: number): string {
  if (startHour < 12) return "Manhã";
  if (startHour < 18) return "Tarde";
  return "Noite";
}

// Meia-noite local de `now` deslocada em `dayOffset` dias — base dos horários
// dos dias extras (diferente do `at(deltaHours)` acima, que é relativo à hora
// atual e só usado nas 6 sessões de hoje).
function dayStart(base: Date, dayOffset: number): number {
  const d = new Date(base);
  d.setDate(d.getDate() + dayOffset);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function buildExtraOccurrences(now: Date): Occurrence[] {
  const occurrences: Occurrence[] = [];
  let letterIndex = 6; // "G" — A..F já usadas nas sessões de hoje

  for (const [dayOffsetKey, sessions] of Object.entries(EXTRA_SESSION_DAYS)) {
    const dayOffset = Number(dayOffsetKey);
    const dayStartMs = dayStart(now, dayOffset);

    sessions.forEach((session, idx) => {
      const startMs = dayStartMs + session.startHour * HOUR;
      const endMs = startMs + session.durationHours * HOUR;
      const letter = sessionLetter(letterIndex++);

      occurrences.push({
        id: `occ-d${dayOffset}-${idx + 1}`,
        eventId: MOCK_LIVE_EVENT_ID,
        slotId: `slot-d${dayOffset}-${idx + 1}`,
        startsAt: new Date(startMs).toISOString(),
        endsAt: new Date(endMs).toISOString(),
        status: "scheduled",
        meta: {
          title: `Sessão ${letter} — ${periodLabel(session.startHour)}`,
          location: session.location,
        },
      });
    });
  }

  return occurrences;
}

// Limites do EventPeriod do mock: derivados diretamente das occurrences
// geradas (min startsAt / max endsAt) em vez de hardcoded, pra period.startDate/
// endDate (usado no header do evento e no bucket "sem sessão" da aba
// Avaliações) nunca ficar mais estreito que as próprias sessões que ele
// deveria cobrir.
export function buildLiveEventPeriodBounds(now: Date): {
  startDate: string;
  endDate: string;
  startsAt: string;
  endsAt: string;
} {
  const occurrences = buildLiveOccurrences(now);
  const startMs = Math.min(...occurrences.map((o) => Date.parse(o.startsAt)));
  const endMs = Math.max(...occurrences.map((o) => Date.parse(o.endsAt)));
  return {
    startDate: new Date(startMs).toISOString().slice(0, 10),
    endDate: new Date(endMs).toISOString().slice(0, 10),
    startsAt: new Date(startMs).toISOString(),
    endsAt: new Date(endMs).toISOString(),
  };
}

export function buildLiveOccurrences(now: Date): Occurrence[] {
  const at = (deltaHours: number) => new Date(now.getTime() + deltaHours * HOUR).toISOString();
  return [
    {
      id: "occ-1",
      eventId: MOCK_LIVE_EVENT_ID,
      slotId: "slot-1",
      startsAt: at(-5),
      endsAt: at(-4),
      status: "scheduled",
      meta: { title: "Sessão A — Manhã", location: "Auditório 1" },
    },
    {
      id: "occ-2",
      eventId: MOCK_LIVE_EVENT_ID,
      slotId: "slot-2",
      startsAt: at(-2),
      endsAt: at(-1),
      status: "scheduled",
      meta: { title: "Sessão B — Manhã", location: "Auditório 2" },
    },
    {
      id: "occ-3",
      eventId: MOCK_LIVE_EVENT_ID,
      slotId: "slot-3",
      startsAt: at(-0.5),
      endsAt: at(0.5),
      status: "scheduled",
      meta: { title: "Sessão C — Ao vivo agora", location: "Auditório 1" },
    },
    {
      id: "occ-4",
      eventId: MOCK_LIVE_EVENT_ID,
      slotId: "slot-4",
      startsAt: at(1),
      endsAt: at(2),
      status: "scheduled",
      meta: { title: "Sessão D — Tarde", location: "Auditório 2" },
    },
    {
      id: "occ-5",
      eventId: MOCK_LIVE_EVENT_ID,
      slotId: "slot-5",
      startsAt: at(3),
      endsAt: at(4),
      status: "scheduled",
      meta: { title: "Sessão E — Tarde", location: "Auditório 1" },
    },
    {
      id: "occ-6",
      eventId: MOCK_LIVE_EVENT_ID,
      slotId: "slot-6",
      startsAt: at(5),
      endsAt: at(6),
      status: "scheduled",
      meta: { title: "Sessão F — Encerramento", location: "Auditório 2" },
    },
    ...buildExtraOccurrences(now),
  ];
}

// Disciplinas compartilhadas entre os projetos. Algumas têm avatarUrl e outras
// não, de propósito — cobre o fallback com ícone nos badges de disciplina.
const LIVE_DISCIPLINES = {
  prog: { id: "disc-prog", name: "Programação Avançada", avatarUrl: "https://picsum.photos/seed/disc-prog/64/64" },
  db: { id: "disc-db", name: "Banco de Dados" },
  mobile: { id: "disc-mobile", name: "Desenvolvimento Mobile", avatarUrl: "https://picsum.photos/seed/disc-mobile/64/64" },
  ux: { id: "disc-ux", name: "UX/UI Design", avatarUrl: "https://picsum.photos/seed/disc-ux/64/64" },
  marketing: { id: "disc-marketing", name: "Marketing Digital" },
  sustain: { id: "disc-sustain", name: "Sustentabilidade", avatarUrl: "https://picsum.photos/seed/disc-sustain/64/64" },
  gestao: { id: "disc-gestao", name: "Gestão de Projetos" },
  iot: { id: "disc-iot", name: "Internet das Coisas" },
  ia: { id: "disc-ia", name: "Inteligência Artificial", avatarUrl: "https://picsum.photos/seed/disc-ia/64/64" },
  blockchain: { id: "disc-blockchain", name: "Blockchain" },
} satisfies Record<string, DisciplineItem>;

// Estudantes dos grupos (um sem avatar, pra cobrir o placeholder do AvatarGroup).
const LIVE_STUDENTS: Record<string, ProjectGroupMember> = {
  s1: { id: "stu-1", name: "Ana Beatriz Lima", avatar: "https://i.pravatar.cc/150?img=32" },
  s2: { id: "stu-2", name: "Carlos Eduardo Nunes", avatar: "https://i.pravatar.cc/150?img=53" },
  s3: { id: "stu-3", name: "Mariana Duarte", avatar: "https://i.pravatar.cc/150?img=45" },
  s4: { id: "stu-4", name: "Gustavo Ferraz", avatar: "https://i.pravatar.cc/150?img=68" },
  s5: { id: "stu-5", name: "Isabela Moreira", avatar: "https://i.pravatar.cc/150?img=41" },
  s6: { id: "stu-6", name: "Henrique Batista", avatar: "https://i.pravatar.cc/150?img=60" },
  s7: { id: "stu-7", name: "Letícia Andrade", avatar: "https://i.pravatar.cc/150?img=48" },
  s8: { id: "stu-8", name: "Vinícius Prado", avatar: "https://i.pravatar.cc/150?img=14" },
  s9: { id: "stu-9", name: "Sofia Carvalho" },
  s10: { id: "stu-10", name: "Bruno Tavares", avatar: "https://i.pravatar.cc/150?img=11" },
};

interface LiveProjectFixture {
  id: string;
  name: string;
  description: string;
  disciplines: DisciplineItem[];
  memberIds: (keyof typeof LIVE_STUDENTS)[];
  status: Project["status"];
  // sem imageSeed = projeto sem imagem (renderiza o fallback do card)
  imageSeed?: string;
}

export const LIVE_PROJECT_FIXTURES: LiveProjectFixture[] = [
  {
    id: "live-proj-1",
    name: "Sistema de Gestão Escolar Inteligente",
    description: "Plataforma completa para gestão de notas, frequência e comunicação escola-família com IA.",
    disciplines: [LIVE_DISCIPLINES.prog, LIVE_DISCIPLINES.db],
    memberIds: ["s1", "s2", "s3", "s4"],
    status: "presented",
    imageSeed: "proj1",
  },
  {
    id: "live-proj-2",
    name: "App de Saúde Mental e Bem-Estar",
    description: "Aplicativo mobile para acompanhamento de bem-estar emocional, meditação guiada e journaling.",
    disciplines: [LIVE_DISCIPLINES.mobile, LIVE_DISCIPLINES.ux],
    memberIds: ["s5", "s6", "s7"],
    status: "not_presented",
    imageSeed: "proj2",
  },
  {
    id: "live-proj-3",
    name: "E-commerce Sustentável Zero Waste",
    description: "Marketplace focado em produtos eco-friendly e sustentáveis com sistema de pontos verdes.",
    disciplines: [LIVE_DISCIPLINES.prog, LIVE_DISCIPLINES.marketing, LIVE_DISCIPLINES.sustain],
    memberIds: ["s8", "s9"],
    status: "presented",
    imageSeed: "proj3",
  },
  {
    id: "live-proj-4",
    name: "Gerenciador de Finanças Pessoais",
    description:
      "Sistema inteligente para controle de gastos, investimentos e planejamento financeiro pessoal, com dashboards de fluxo de caixa e metas de economia. Projeto de referência pra QA visual da página de detalhe (todas as seções populadas).",
    disciplines: [LIVE_DISCIPLINES.prog, LIVE_DISCIPLINES.db, LIVE_DISCIPLINES.gestao],
    memberIds: ["s10", "s1", "s5", "s9", "s3"],
    status: "not_presented",
    imageSeed: "proj4",
  },
  {
    id: "live-proj-5",
    name: "Plataforma EAD com Gamificação",
    description: "LMS completo com gamificação, certificados digitais e acompanhamento de progresso em tempo real.",
    disciplines: [LIVE_DISCIPLINES.prog, LIVE_DISCIPLINES.ux, LIVE_DISCIPLINES.gestao, LIVE_DISCIPLINES.sustain],
    memberIds: ["s2", "s4", "s6", "s8"],
    status: "in_progress",
    imageSeed: "proj5",
  },
  {
    id: "live-proj-6",
    name: "IoT para Agricultura de Precisão",
    description: "Sistema de sensores IoT para monitoramento de solo, clima e otimização de irrigação.",
    disciplines: [LIVE_DISCIPLINES.iot, LIVE_DISCIPLINES.prog],
    memberIds: ["s3", "s7", "s10"],
    status: "incomplete",
    imageSeed: "proj6",
  },
  {
    id: "live-proj-7",
    name: "Assistente Virtual para Idosos",
    description: "Interface conversacional com IA para auxiliar idosos em tarefas diárias e lembretes de medicação.",
    disciplines: [LIVE_DISCIPLINES.ia, LIVE_DISCIPLINES.ux],
    memberIds: ["s1", "s9"],
    status: "scheduled",
  },
  {
    id: "live-proj-8",
    name: "Blockchain para Cadeia Produtiva",
    description: "Sistema de rastreabilidade de produtos usando blockchain para garantir autenticidade.",
    disciplines: [LIVE_DISCIPLINES.blockchain, LIVE_DISCIPLINES.prog],
    memberIds: ["s4", "s5", "s6", "s2"],
    status: "scheduled",
  },
  {
    id: "live-proj-9",
    name: "Robótica Educacional Modular",
    description: "Kit de robótica modular open-source para ensino de programação em escolas públicas.",
    disciplines: [LIVE_DISCIPLINES.prog, LIVE_DISCIPLINES.gestao],
    memberIds: ["s7"],
    status: "scheduled",
  },
];

export function buildLiveProjects(): Project[] {
  const now = new Date().toISOString();
  return LIVE_PROJECT_FIXTURES.map((fixture) => {
    const imageUrl = fixture.imageSeed ? `https://picsum.photos/seed/${fixture.imageSeed}/400/300` : undefined;
    return {
      id: fixture.id,
      name: fixture.name,
      description: fixture.description,
      image: imageUrl ? { url: imageUrl, imageId: `img-${fixture.imageSeed}` } : undefined,
      avatarUrl: imageUrl,
      groupMembers: fixture.memberIds.map((memberId) => LIVE_STUDENTS[memberId]),
      formIds: [],
      eventId: MOCK_LIVE_EVENT_ID,
      disciplineIds: fixture.disciplines.map((d) => d.id),
      compactDisciplines: fixture.disciplines,
      totalGrade: null,
      isPublished: true,
      publishedAt: now,
      status: fixture.status,
      submissionDate: now,
      evaluationIds: [],
      createdAt: now,
      updatedAt: now,
    };
  });
}

// A sessão não conhece projetos, só vínculos form×projeto (FormAssignment):
// cada fixture abaixo é designado a UMA sessão (occurrenceId → vira o
// ProjectSessionAssignment). Por isso o mesmo projeto aparece em sessões
// diferentes (com vínculos diferentes) e mais de uma vez na mesma sessão.
interface FormAssignmentFixture {
  id: string;
  formId: string;
  formName: string;
  projectId: string;
  // null = vínculo sem sessão designada (sessionMode "free" permite isso) —
  // vira o bucket sintético "Sem sessão" em vez de um ProjectSessionAssignment.
  occurrenceId: string | null;
  // minutesAgo = há quantos minutos a avaliação foi atualizada pela última vez
  rows: { evaluatorId: keyof typeof LIVE_EVALUATORS; status: Evaluation["status"]; minutesAgo?: number }[];
}

const FORM_ASSIGNMENT_FIXTURES: FormAssignmentFixture[] = [
  // occ-1 (encerrada)
  { id: "fa-1", formId: "form-tech-eval-1", formName: "Avaliação Técnica", projectId: "live-proj-1", occurrenceId: "occ-1", rows: [{ evaluatorId: "u1", status: "completed", minutesAgo: 290 }] },
  { id: "fa-2", formId: "form-presentation-1", formName: "Avaliação de Apresentação", projectId: "live-proj-1", occurrenceId: "occ-1", rows: [{ evaluatorId: "u2", status: "completed", minutesAgo: 280 }] },
  { id: "fa-3", formId: "form-tech-eval-2", formName: "Avaliação Técnica", projectId: "live-proj-2", occurrenceId: "occ-1", rows: [{ evaluatorId: "u1", status: "not_evaluated", minutesAgo: 240 }] },
  { id: "fa-18", formId: "form-tech-eval-9", formName: "Avaliação Técnica", projectId: "live-proj-4", occurrenceId: "occ-1", rows: [{ evaluatorId: "u3", status: "completed", minutesAgo: 300 }] },
  // occ-2 (encerrada)
  { id: "fa-4", formId: "form-innovation-1", formName: "Avaliação de Inovação", projectId: "live-proj-3", occurrenceId: "occ-2", rows: [
    { evaluatorId: "u2", status: "completed", minutesAgo: 130 },
    { evaluatorId: "u3", status: "completed", minutesAgo: 125 },
  ] },
  { id: "fa-5", formId: "form-tech-eval-3", formName: "Avaliação Técnica", projectId: "live-proj-4", occurrenceId: "occ-2", rows: [{ evaluatorId: "u1", status: "no_show", minutesAgo: 120 }] },
  // occ-3 (sessão atual) — projetos 2/3/4/7/8 também têm vínculos em outras sessões
  { id: "fa-6", formId: "form-tech-eval-4", formName: "Avaliação Técnica", projectId: "live-proj-5", occurrenceId: "occ-3", rows: [{ evaluatorId: "org-1", status: "completed", minutesAgo: 5 }] },
  { id: "fa-7", formId: "form-tech-eval-5", formName: "Avaliação Técnica", projectId: "live-proj-6", occurrenceId: "occ-3", rows: [{ evaluatorId: "u2", status: "completed", minutesAgo: 27 }] },
  { id: "fa-8", formId: "form-presentation-2", formName: "Avaliação de Apresentação", projectId: "live-proj-6", occurrenceId: "occ-3", rows: [
    { evaluatorId: "u3", status: "in_progress", minutesAgo: 23 },
    { evaluatorId: "u1", status: "completed", minutesAgo: 35 },
    { evaluatorId: "u4", status: "completed", minutesAgo: 40 },
  ] },
  { id: "fa-9", formId: "form-social-impact-1", formName: "Avaliação de Impacto Social", projectId: "live-proj-6", occurrenceId: "occ-3", rows: [{ evaluatorId: "u1", status: "in_progress", minutesAgo: 12 }] },
  { id: "fa-13", formId: "form-social-impact-3", formName: "Avaliação de Impacto Social", projectId: "live-proj-3", occurrenceId: "occ-3", rows: [
    { evaluatorId: "u5", status: "in_progress", minutesAgo: 31 },
    { evaluatorId: "u6", status: "completed", minutesAgo: 41 },
  ] },
  { id: "fa-14", formId: "form-business-2", formName: "Avaliação de Modelo de Negócio", projectId: "live-proj-4", occurrenceId: "occ-3", rows: [] },
  { id: "fa-19", formId: "form-presentation-4", formName: "Avaliação de Apresentação", projectId: "live-proj-4", occurrenceId: "occ-3", rows: [
    { evaluatorId: "u4", status: "in_progress", minutesAgo: 8 },
    { evaluatorId: "u6", status: "completed", minutesAgo: 15 },
  ] },
  { id: "fa-15", formId: "form-presentation-3", formName: "Avaliação de Apresentação", projectId: "live-proj-2", occurrenceId: "occ-3", rows: [
    { evaluatorId: "u1", status: "completed", minutesAgo: 14 },
    { evaluatorId: "u4", status: "completed", minutesAgo: 19 },
  ] },
  { id: "fa-16", formId: "form-tech-eval-7", formName: "Avaliação Técnica", projectId: "live-proj-7", occurrenceId: "occ-3", rows: [] },
  { id: "fa-17", formId: "form-tech-eval-8", formName: "Avaliação Técnica", projectId: "live-proj-8", occurrenceId: "occ-3", rows: [{ evaluatorId: "u4", status: "in_progress", minutesAgo: 18 }] },
  // occ-4..6 (futuras)
  { id: "fa-10", formId: "form-social-impact-2", formName: "Avaliação de Impacto Social", projectId: "live-proj-7", occurrenceId: "occ-4", rows: [{ evaluatorId: "u1", status: "scheduled" }] },
  { id: "fa-20", formId: "form-social-impact-4", formName: "Avaliação de Impacto Social", projectId: "live-proj-4", occurrenceId: "occ-4", rows: [{ evaluatorId: "u5", status: "scheduled" }] },
  { id: "fa-11", formId: "form-business-1", formName: "Avaliação de Modelo de Negócio", projectId: "live-proj-8", occurrenceId: "occ-5", rows: [{ evaluatorId: "u2", status: "scheduled" }] },
  { id: "fa-12", formId: "form-tech-eval-6", formName: "Avaliação Técnica", projectId: "live-proj-9", occurrenceId: "occ-6", rows: [{ evaluatorId: "org-1", status: "scheduled" }] },
  // Sem sessão designada (sessionMode "free") — nenhum ProjectSessionAssignment
  // criado pra estes (ver buildLiveSessionAssignments), liberados o evento
  // todo. live-proj-2 também aparece em occ-1/occ-3, de propósito, pra testar
  // o mesmo projeto com vínculos em sessão real + vínculo sem sessão ao
  // mesmo tempo.
  { id: "fa-21", formId: "form-sustainability-1", formName: "Avaliação de Sustentabilidade", projectId: "live-proj-2", occurrenceId: null, rows: [
    { evaluatorId: "u1", status: "available" },
    { evaluatorId: "u5", status: "completed", minutesAgo: 50 },
  ] },
  { id: "fa-22", formId: "form-social-impact-5", formName: "Avaliação de Impacto Social", projectId: "live-proj-9", occurrenceId: null, rows: [{ evaluatorId: "u4", status: "available" }] },
];

export function buildLiveSessionAssignments(): ProjectSessionAssignment[] {
  const createdAt = new Date().toISOString();
  return FORM_ASSIGNMENT_FIXTURES.filter((fa) => fa.occurrenceId != null).map((fa) => ({
    id: `psa-${fa.id}`,
    eventId: MOCK_LIVE_EVENT_ID,
    formAssignmentId: fa.id,
    eventSessionId: fa.occurrenceId as string,
    createdAt,
  }));
}

export function buildLiveFormAssignments(): FormAssignment[] {
  return FORM_ASSIGNMENT_FIXTURES.map((fa) => ({
    id: fa.id,
    formId: fa.formId,
    projectId: fa.projectId,
    eventId: MOCK_LIVE_EVENT_ID,
    accessMode: "restricted",
    restrictedToSessionPeriod: true,
    createdAt: new Date().toISOString(),
    gradedEvaluators: fa.rows.map((row) => {
      const identity = LIVE_EVALUATORS[row.evaluatorId];
      const evaluator: FormAssignedEvaluator = {
        userId: identity.userId,
        name: identity.name,
        avatarUrl: identity.avatarUrl,
        role: identity.role,
        scheduledAt: null,
      };
      return evaluator;
    }),
  }));
}

export function buildLiveEvaluations(): Evaluation[] {
  const nowMs = Date.now();
  return FORM_ASSIGNMENT_FIXTURES.flatMap((fa) =>
    fa.rows.map((row, idx) => {
      const timestamp = new Date(nowMs - (row.minutesAgo ?? 0) * 60 * 1000).toISOString();
      return {
        id: `eval-${fa.id}-${idx}`,
        contextType: "event",
        formId: fa.formId,
        projectId: fa.projectId,
        formAssignmentId: fa.id,
        evaluatorId: LIVE_EVALUATORS[row.evaluatorId].userId,
        eventId: MOCK_LIVE_EVENT_ID,
        round: 1,
        answers: [],
        status: row.status,
        createdAt: timestamp,
        updatedAt: timestamp,
      };
    })
  );
}

// Ligação form-assignment -> evaluation, útil pro helper de agrupamento não
// precisar refazer o flatMap acima toda vez.
export function buildLiveFormAssignmentEvaluationMap(): Map<string, Evaluation[]> {
  const map = new Map<string, Evaluation[]>();
  const evaluations = buildLiveEvaluations();
  let cursor = 0;
  for (const fa of FORM_ASSIGNMENT_FIXTURES) {
    const rows = evaluations.slice(cursor, cursor + fa.rows.length);
    map.set(fa.id, rows);
    cursor += fa.rows.length;
  }
  return map;
}

export function getFormAssignmentFormName(formAssignmentId: string): string {
  return FORM_ASSIGNMENT_FIXTURES.find((fa) => fa.id === formAssignmentId)?.formName ?? "Formulário";
}

export function getLiveProjectName(projectId: string): string {
  return LIVE_PROJECT_FIXTURES.find((p) => p.id === projectId)?.name ?? projectId;
}

// Thumbnail + disciplina do projeto, pros cards da aba Avaliações (mesmos
// dados que buildLiveProjects já monta, só resolvidos por id sem precisar
// materializar a lista inteira de Project).
export function getLiveProjectImageUrl(projectId: string): string | null {
  const fixture = LIVE_PROJECT_FIXTURES.find((p) => p.id === projectId);
  return fixture?.imageSeed ? `https://picsum.photos/seed/${fixture.imageSeed}/400/300` : null;
}

export function getLiveProjectDisciplines(projectId: string): DisciplineItem[] {
  return LIVE_PROJECT_FIXTURES.find((p) => p.id === projectId)?.disciplines ?? [];
}
