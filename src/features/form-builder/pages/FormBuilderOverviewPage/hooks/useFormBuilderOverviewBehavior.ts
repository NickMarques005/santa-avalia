// useFormBuilderOverviewBehavior.ts — composição de queries (stats + drafts
// + templates) consumida pela FormBuilderOverviewPage. Ações imperativas
// (navegar, criar, remover) ficam em useFormBuilderOverviewActions.ts
// (RDN-3G)
import { useMemo } from "react";
import { useFormBuilderStats } from "@/features/form-builder/pages/FormBuilderOverviewPage/services/useFormBuilderStats.api";
import { useMyFormsService } from "@/features/form/hooks/useMyFormsService";
import { useTemplateFormService } from "@/features/templates/hooks/useTemplateFormService";
import { mapFormTemplateToEditFormTemplateItem } from "@/features/templates/helpers/mapFormTemplateToEditFormTemplateItem.helper";
import type { FormBuilderDraftItem } from "@/features/form-builder/pages/FormBuilderOverviewPage/types/form-builder-overview.types";
import type { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import type { FormOverviewItem } from "@/features/form/types/form.item.types";

const DRAFTS_DISPLAY_LIMIT = 8;
// Sem sort "mostUsed" real no endpoint de templates — busca uma página
// maior e deriva "populares nesta semana" client-side (lastUsedAt <= 7 dias)
// a partir dela. Aproximação: templates fora dessa página não entram na
// contagem (ver RDN-3O, que pede um jeito melhor de calcular isso).
const TEMPLATES_USAGE_SAMPLE_LIMIT = 100;
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

function toDraftItem(form: FormOverviewItem): FormBuilderDraftItem {
  return {
    id: form.id,
    title: form.title,
    status: form.status,
    updatedAt: form.updatedAt,
    sectionsCount: form.sectionsCount,
    fieldCount: form.fieldCount,
    formSnapshotUrl: form.formSnapshotUrl,
    inRevision: !!form.revisionState,
  };
}

export function useFormBuilderOverviewBehavior() {
  // buildingNowCount e openDraftsCount vêm de GET /forms/builder-stats
  // (ambos globais, "de qualquer avaliador/form"); popularTemplatesThisWeekCount
  // é calculado abaixo a partir de dados que o produto já expõe de verdade.
  const statsQuery = useFormBuilderStats();

  // "Continuando de onde você parou" — rascunhos DO PRÓPRIO usuário, tanto
  // type:"single" quanto type:"event" (desde que já editados por ele ao
  // menos uma vez — `editedByMe`, ver RDN-3O; até o backend suportar esse
  // filtro, a fatia de forms de evento pode vir mais ampla do que deveria).
  // Publicados com revisão aberta também entram (`withOpenRevision`): de evento e
  // os avulsos da biblioteca revisados para apresentações.
  const individualDraftsService = useMyFormsService({
    scope: "individual",
    status: "draft",
    withOpenRevision: true,
    sort: "recent",
    limit: DRAFTS_DISPLAY_LIMIT,
  });

  const projectDraftsService = useMyFormsService({
    scope: "project",
    status: "draft",
    withOpenRevision: true,
    sort: "recent",
    limit: DRAFTS_DISPLAY_LIMIT,
    editedByMe: true,
  });

  const templatesQuery = useTemplateFormService().useList({ limit: DRAFTS_DISPLAY_LIMIT });
  const templatesUsageSampleQuery = useTemplateFormService().useList({
    limit: TEMPLATES_USAGE_SAMPLE_LIMIT,
  });

  const drafts: FormBuilderDraftItem[] = useMemo(() => {
    const merged = [
      ...individualDraftsService.forms.map(toDraftItem),
      ...projectDraftsService.forms.map(toDraftItem),
    ];
    merged.sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );
    return merged.slice(0, DRAFTS_DISPLAY_LIMIT);
  }, [individualDraftsService.forms, projectDraftsService.forms]);

  const templates: EditFormTemplateItem[] = useMemo(
    () => (templatesQuery.data?.data ?? []).map(mapFormTemplateToEditFormTemplateItem),
    [templatesQuery.data],
  );

  const popularTemplatesThisWeekCount = useMemo(() => {
    const now = Date.now();
    return (templatesUsageSampleQuery.data?.data ?? []).filter((template) => {
      if (!template.lastUsedAt) return false;
      return now - new Date(template.lastUsedAt).getTime() <= SEVEN_DAYS_MS;
    }).length;
  }, [templatesUsageSampleQuery.data]);

  const stats = {
    buildingNowCount: statsQuery.data?.buildingNowCount ?? 0,
    buildingNowTrend: statsQuery.data?.buildingNowTrend,
    openDraftsCount: statsQuery.data?.openDraftsCount ?? 0,
    openDraftsTrend: statsQuery.data?.openDraftsTrend,
    popularTemplatesThisWeekCount,
    popularTemplatesTrend: statsQuery.data?.popularTemplatesTrend,
  };

  return {
    stats,
    drafts,
    templates,
    isLoadingStats: statsQuery.isLoading,
    isLoading:
      individualDraftsService.isLoading ||
      projectDraftsService.isLoading ||
      templatesQuery.isLoading ||
      statsQuery.isLoading,
    removeDraftFromCache: () => {
      individualDraftsService.refetch();
      projectDraftsService.refetch();
    },
  };
}

export default useFormBuilderOverviewBehavior;
