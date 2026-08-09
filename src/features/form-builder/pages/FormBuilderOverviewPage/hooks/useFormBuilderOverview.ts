// useFormBuilderOverview.ts
import { useCallback, useState } from "react";
import { mockFormBuilderDrafts, mockFormBuilderStats, mockFormBuilderTemplates } from "../mocks/formBuilderOverviewMockData";
import { FormBuilderDraftItem } from "../types/form-builder-overview.types";


export function useFormBuilderOverview() {
  const [stats] = useState(mockFormBuilderStats);
  const [drafts, setDrafts] = useState<FormBuilderDraftItem[]>(
    mockFormBuilderDrafts,
  );
  const [templates] = useState(mockFormBuilderTemplates);
  const [isLoading] = useState(false);

  // Ordena sempre por atividade mais recente — "de onde você parou" só faz
  // sentido nessa ordem
  const sortedDrafts = [...drafts].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  );

  const removeDraft = useCallback((id: string) => {
    setDrafts((prev) => prev.filter((d) => d.id !== id));
    // TODO: chamada API — DELETE /forms/:id
  }, []);

  return {
    stats,
    drafts: sortedDrafts,
    templates,
    isLoading,
    removeDraft,
  };
}
