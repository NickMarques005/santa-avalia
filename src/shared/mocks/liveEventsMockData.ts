import { LiveEventCompactItem } from "@/features/events/types/live-event.types";

// Mock só pra validar o widget global de "eventos em andamento" (sidebars) —
// sem serviço real ainda, sempre habilitado (ver LiveEventsProvider).
export const mockLiveEvents: LiveEventCompactItem[] = [
  {
    id: "1",
    slug: "feira-ciencias-2026",
    name: "Feira de Ciências 2026",
    status: "in_progress",
    description: "Exposição de projetos de ciências do ensino médio",
    memberCount: 48,
    activeCount: 14,
    hasNotification: true,
    image: "https://res.cloudinary.com/dn5fb092n/image/upload/v1786584291/santaavalia/events/jyowimeojcb8thfdokew.jpg"
  },
  {
    id: "2",
    slug: "mostra-robotica-2026",
    name: "Mostra de Robótica 2026",
    status: "in_progress",
    description: "Inovações em robótica e automação aplicada",
    memberCount: 35,
    activeCount: 8,
  },
  {
    id: "3",
    slug: "simposio-inovacao",
    name: "Simpósio de Inovação",
    status: "upcoming",
    description: "Debates e palestras sobre o futuro da tecnologia",
    memberCount: 120,
  },
];

export default mockLiveEvents;
