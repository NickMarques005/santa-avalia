import { ResourceActivityEvent } from "@/features/events/types/edit/resource/resource-activity.types";

const daysAgo = (d: number, hour = 10): string => {
  const dt = new Date();
  dt.setUTCDate(dt.getUTCDate() - d);
  dt.setUTCHours(hour, 0, 0, 0);
  return dt.toISOString();
};

let seq = 1;
const id = () => `act-${String(seq++).padStart(3, "0")}`;

/**
 * Registros crus de atividade — cada um é um evento isolado (id + kind +
 * action + recurso + ator + quando). O agrupamento por período/bucket é
 * feito por groupResourceActivityByPeriod, igual a um GET /activity real
 * devolveria a lista plana e o front decide como bucketizar.
 *
 * Cobre ~25 dias pra servir os 3 períodos (7d / 30d / evento todo) com o
 * mesmo array — inclui dias sem nenhuma atividade de propósito, pra testar
 * o bucket vazio no gráfico.
 */
export const resourceActivityRecordsMock: ResourceActivityEvent[] = [
  // hoje — dia ativo
  {
    id: id(),
    kind: "evaluation",
    action: "completed",
    resourceId: "eval-1",
    resourceName: "Sistema de Reservas Online",
    actorName: "Bruno Silva",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=8",
    occurredAt: daysAgo(0, 9),
  },
  {
    id: id(),
    kind: "project",
    action: "updated",
    resourceId: "proj-6",
    resourceName: "Portal de Eventos",
    actorName: "Ana Clara Souza",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=32",
    occurredAt: daysAgo(0, 11),
  },
  {
    id: id(),
    kind: "form",
    action: "updated",
    resourceId: "form-2",
    resourceName: "Formulário de Feedback da Banca",
    actorName: "Rafael Costa",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=15",
    occurredAt: daysAgo(0, 14),
  },

  // ontem — pico
  {
    id: id(),
    kind: "project",
    action: "published",
    resourceId: "proj-7",
    resourceName: "Sistema de Reservas Online",
    actorName: "Ana Clara Souza",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=32",
    occurredAt: daysAgo(1, 9),
  },
  {
    id: id(),
    kind: "report",
    action: "generated",
    resourceId: "report-1",
    resourceName: "Desempenho Geral do Evento — Julho 2025",
    actorName: "Sistema",
    occurredAt: daysAgo(1, 9),
  },
  {
    id: id(),
    kind: "report",
    action: "generated",
    resourceId: "report-2",
    resourceName: "Ranking de Inovação (Índice Composto)",
    actorName: "Sistema",
    occurredAt: daysAgo(1, 10),
  },
  {
    id: id(),
    kind: "discipline",
    action: "updated",
    resourceId: "disc-1",
    resourceName: "Engenharia de Software",
    actorName: "Juliana Costa",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=44",
    occurredAt: daysAgo(1, 13),
  },
  {
    id: id(),
    kind: "form",
    action: "created",
    resourceId: "form-2",
    resourceName: "Formulário de Feedback da Banca",
    actorName: "Rafael Costa",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=15",
    occurredAt: daysAgo(1, 15),
  },

  // 2 dias atrás
  {
    id: id(),
    kind: "project",
    action: "updated",
    resourceId: "proj-2",
    resourceName: "App Mobile para Delivery",
    actorName: "Beatriz Almeida",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=47",
    occurredAt: daysAgo(2, 10),
  },

  // 3 dias atrás — quieto (só 1 evento)
  {
    id: id(),
    kind: "discipline",
    action: "created",
    resourceId: "disc-6",
    resourceName: "Inteligência Artificial",
    actorName: "Marina Alves",
    occurredAt: daysAgo(3, 16),
  },

  // 4 dias atrás — nada (bucket vazio de propósito)

  // 5 dias atrás — pico (publicação em massa antes do prazo)
  {
    id: id(),
    kind: "project",
    action: "published",
    resourceId: "proj-1",
    resourceName: "Sistema de Gestão Acadêmica",
    actorName: "Ana Clara Souza",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=32",
    occurredAt: daysAgo(5, 8),
  },
  {
    id: id(),
    kind: "project",
    action: "published",
    resourceId: "proj-4",
    resourceName: "E-commerce Platform",
    actorName: "Beatriz Almeida",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=47",
    occurredAt: daysAgo(5, 9),
  },
  {
    id: id(),
    kind: "project",
    action: "published",
    resourceId: "proj-5",
    resourceName: "Sistema de Monitoramento IoT",
    actorName: "Lucas Martins",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=12",
    occurredAt: daysAgo(5, 9),
  },
  {
    id: id(),
    kind: "form",
    action: "published",
    resourceId: "form-1",
    resourceName: "Formulário de Inscrição 2025",
    actorName: "Ana Clara Souza",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=32",
    occurredAt: daysAgo(5, 11),
  },
  {
    id: id(),
    kind: "evaluation",
    action: "completed",
    resourceId: "eval-2",
    resourceName: "App Mobile para Delivery",
    actorName: "Bruno Silva",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=8",
    occurredAt: daysAgo(5, 15),
  },

  // 6 dias atrás
  {
    id: id(),
    kind: "discipline",
    action: "created",
    resourceId: "disc-5",
    resourceName: "Banco de Dados",
    actorName: "Carlos Mendes",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=51",
    occurredAt: daysAgo(6, 10),
  },
  {
    id: id(),
    kind: "project",
    action: "created",
    resourceId: "proj-8",
    resourceName: "Banco de Dados Acadêmico",
    actorName: "Lucas Martins",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=12",
    occurredAt: daysAgo(6, 14),
  },

  // --- além dos 7 dias, pra cobrir 30d / "evento todo" ---
  {
    id: id(),
    kind: "project",
    action: "created",
    resourceId: "proj-3",
    resourceName: "Dashboard de Analytics",
    actorName: "Lucas Martins",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=12",
    occurredAt: daysAgo(10, 10),
  },
  {
    id: id(),
    kind: "discipline",
    action: "created",
    resourceId: "disc-1",
    resourceName: "Engenharia de Software",
    actorName: "Juliana Costa",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=44",
    occurredAt: daysAgo(14, 9),
  },
  {
    id: id(),
    kind: "form",
    action: "created",
    resourceId: "form-1",
    resourceName: "Formulário de Inscrição 2025",
    actorName: "Ana Clara Souza",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=32",
    occurredAt: daysAgo(18, 11),
  },
  {
    id: id(),
    kind: "project",
    action: "created",
    resourceId: "proj-6",
    resourceName: "Portal de Eventos",
    actorName: "Rafael Costa",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=15",
    occurredAt: daysAgo(20, 13),
  },
  {
    id: id(),
    kind: "project",
    action: "created",
    resourceId: "proj-2",
    resourceName: "App Mobile para Delivery",
    actorName: "Beatriz Almeida",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=47",
    occurredAt: daysAgo(22, 10),
  },
  {
    id: id(),
    kind: "project",
    action: "created",
    resourceId: "proj-7",
    resourceName: "Sistema de Reservas Online",
    actorName: "Pedro Henrique",
    occurredAt: daysAgo(25, 15),
  },
];
