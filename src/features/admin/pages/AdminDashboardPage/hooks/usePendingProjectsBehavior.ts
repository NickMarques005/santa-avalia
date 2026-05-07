import { useState, useEffect } from "react";

export interface PendingProjectEvent {
  eventName: string;
  evaluated: number;
  pending: number;
}

export interface PendingProjectsData {
  totalPending: number;
  totalProjects: number;
  pendingRate: number;
  byEvent: PendingProjectEvent[];
}

const mockData: PendingProjectsData = {
  totalPending: 28,
  totalProjects: 67,
  pendingRate: 42,
  byEvent: [
    { eventName: "Feira de Ciências", evaluated: 20, pending: 14 },
    { eventName: "Banca TCC", evaluated: 10, pending: 2 },
    { eventName: "Mostra Cultural", evaluated: 5, pending: 16 },
    { eventName: "Olimpíada Math", evaluated: 8, pending: 7 },
    { eventName: "Hackathon", evaluated: 3, pending: 9 },
  ],
};

interface UsePendingProjectsReturn {
  data: PendingProjectsData | null;
  isLoading: boolean;
}

export function usePendingProjectsBehavior(): UsePendingProjectsReturn {
  const [data, setData] = useState<PendingProjectsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setData(mockData);
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return { data, isLoading };
}