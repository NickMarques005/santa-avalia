import { useState, useEffect } from "react";
import { AdminEventItem } from "@/shared/types/features/event/event.item.types";

// Mock — substituir por: GET /admin/events/attention?limit=20
// Já vem ordenado por urgência pelo backend.
const mockAdminEvents: AdminEventItem[] = [
  {
    // 1. ending_soon: in_progress, acabando em menos de 48h, avaliações incompletas
    id: "1",
    slug: "feira-de-ciencias-2025",
    name: "Feira de Ciências 2025",
    status: "in_progress",
    periodLabel: "12 Mai – 13 Mai",
    imageUrl:
      "https://images.unsplash.com/photo-1532094349884-543559373e73?w=400",
    projectCount: 34,
    memberCount: 8,
    evaluationProgress: { completed: 18, total: 34 },
    alertType: "ending_soon",
  },
  {
    // 2. low_progress: in_progress, avaliações muito abaixo do esperado
    id: "2",
    slug: "banca-de-tcc-eng-civil",
    name: "Banca de TCC — Eng. Civil",
    status: "in_progress",
    periodLabel: "10 Mai – 20 Mai",
    imageUrl: null,
    projectCount: 12,
    memberCount: 5,
    evaluationProgress: { completed: 2, total: 12 },
    alertType: "low_progress",
  },
  {
    // 3. in_progress saudável — sem alerta, só visibilidade
    id: "3",
    slug: "mostra-cultural-interclasses",
    name: "Mostra Cultural Interclasses",
    status: "in_progress",
    periodLabel: "08 Mai – 30 Mai",
    imageUrl:
      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=400",
    projectCount: 21,
    memberCount: 11,
    evaluationProgress: { completed: 19, total: 21 },
    alertType: null,
  },
  {
    // 4. upcoming — próximo evento, sem alerta
    id: "4",
    slug: "semana-da-inovacao",
    name: "Semana da Inovação",
    status: "upcoming",
    periodLabel: "20 Mai – 24 Mai",
    imageUrl:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400",
    projectCount: 15,
    memberCount: 6,
    evaluationProgress: { completed: 0, total: 15 },
    alertType: null,
  },
  {
    // 5. upcoming — outro próximo
    id: "5",
    slug: "hackathon-sustentabilidade",
    name: "Hackathon Sustentabilidade",
    status: "upcoming",
    periodLabel: "28 Mai – 29 Mai",
    imageUrl: null,
    projectCount: 18,
    memberCount: 7,
    evaluationProgress: { completed: 0, total: 18 },
    alertType: null,
  },
  {
    // 6. stale_draft — rascunho esquecido
    id: "6",
    slug: "workshop-de-robotica-avancado",
    name: "Workshop de Robótica Avançado",
    status: "draft",
    periodLabel: "10 Jun – 14 Jun",
    imageUrl: null,
    projectCount: 0,
    memberCount: 2,
    evaluationProgress: undefined,
    alertType: "stale_draft",
  },
];

interface UseAdminEventsReturn {
  events: AdminEventItem[];
  isLoading: boolean;
}

/**
 * Busca eventos priorizados por urgência para o painel do admin.
 * Substituir mock por: GET /admin/events/attention?limit=20
 */
export function useAdminEventsBehavior(): UseAdminEventsReturn {
  const [events, setEvents] = useState<AdminEventItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setEvents(mockAdminEvents);
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return { events, isLoading };
}