import { AdminEventItem } from "../../features/events/types/event.item.types";

const daysAgo = (n: number) => new Date(Date.now() - n * 864e5).toISOString();

const daysFromNow = (n: number) =>
  new Date(Date.now() + n * 864e5).toISOString();

/** Formata duas datas ISO como "DD Mmm – DD Mmm" em pt-BR */
const formatPeriod = (start: string, end: string): string => {
  const fmt = (d: string) =>
    new Date(d).toLocaleDateString("pt-BR", { day: "numeric", month: "short" });
  return `${fmt(start)} – ${fmt(end)}`;
};

export const mockAdminEvents: AdminEventItem[] = [
  {
    id: "event-01",
    name: "Hackathon UFSC 2026",
    status: "in_progress",
    periodLabel: formatPeriod(daysAgo(2), daysFromNow(5)),
    projectCount: 18,
    memberCount: 42,
    imageUrl: null,
  },
  {
    id: "event-02",
    name: "Feira de Inovação 2026",
    status: "in_progress",
    periodLabel: formatPeriod(daysAgo(1), daysFromNow(3)),
    projectCount: 31,
    memberCount: 67,
    imageUrl: null,
  },
  {
    id: "event-03",
    name: "Semana Científica — Maio",
    status: "upcoming",
    periodLabel: formatPeriod(daysFromNow(10), daysFromNow(14)),
    projectCount: 24,
    memberCount: 55,
    imageUrl: null,
  },
  {
    id: "event-04",
    name: "Olimpíada de Tecnologia",
    status: "completed",
    periodLabel: formatPeriod(daysAgo(30), daysAgo(27)),
    projectCount: 12,
    memberCount: 28,
    imageUrl: null,
  },
];
