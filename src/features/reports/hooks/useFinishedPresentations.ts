import { useMemo } from "react";
import { useListMyPresentations } from "@/features/presentations/services/presentation.api";
import type { CompactPresentation } from "@/features/presentations/types/presentation.types";

// Teto da consulta — a lista é um seletor com busca local (mesmo teto de useFinishedEvents).
const LIMIT = 50;

// Apresentações em que o usuário pode gerar relatório: encerradas e geridas por ele (D2/D3).
export function useFinishedPresentations() {
  const query = useListMyPresentations({ status: "finished", limit: LIMIT });
  const data = query.data;

  const presentations = useMemo<CompactPresentation[]>(() => (data?.data ?? []).filter((presentation) => presentation.canManage), [data]);

  return { presentations, isLoading: query.isLoading, isError: query.isError };
}
