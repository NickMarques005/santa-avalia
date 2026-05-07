import { useState, useEffect, useMemo } from "react";

export interface FormsActivityDay {
  day: string; // "Seg", "Ter", etc.
  responses: number;
}

export interface FormsActivityData {
  /** Formulários de evento publicados em eventos in_progress */
  activeEventForms: number;
  /** Total de respostas submetidas no período */
  totalResponses: number;
  /** Respostas concluídas / total esperado (avaliadores × projetos) */
  responseRate: number; // 0–100
  /** Respostas por dia nos últimos 7 dias */
  sparkData: FormsActivityDay[];
  /** Formulários em uso em apresentações ativas */
  activeIndividualForms: number;
}

const mockData: FormsActivityData = {
  activeEventForms: 7,
  totalResponses: 143,
  responseRate: 68,
  activeIndividualForms: 4,
  sparkData: [
    { day: "Seg", responses: 12 },
    { day: "Ter", responses: 28 },
    { day: "Qua", responses: 19 },
    { day: "Qui", responses: 34 },
    { day: "Sex", responses: 22 },
    { day: "Sáb", responses: 16 },
    { day: "Dom", responses: 12 },
  ],
};

interface UseFormsActivityReturn {
  data: FormsActivityData | null;
  isLoading: boolean;
}

/**
 * Atividade de formulários de evento em andamento.
 * Substituir por: GET /admin/forms/activity
 */
export function useFormsActivityBehavior(): UseFormsActivityReturn {
  const [data, setData] = useState<FormsActivityData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setData(mockData);
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const trendPct = useMemo(() => {
    if (!data) return 0;
    const half = Math.floor(data.sparkData.length / 2);
    const prev = data.sparkData
      .slice(0, half)
      .reduce((s, d) => s + d.responses, 0);
    const curr = data.sparkData
      .slice(half)
      .reduce((s, d) => s + d.responses, 0);
    if (prev === 0) return 0;
    return Math.round(((curr - prev) / prev) * 100);
  }, [data]);

  return { data, isLoading };
}
