// useOverviewFormBehavior.ts
import { useCallback } from "react";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useMyFormsService } from "@/features/form/hooks/useMyFormsService";
import { useDeleteMyForm } from "@/features/form/services/useDeleteMyForm.api";
import { useArchiveMyForm } from "@/features/form/services/useArchiveMyForm.api";
import { useRestoreMyForm } from "@/features/form/services/useRestoreMyForm.api";
import { useRestoreEventForm } from "@/features/form/services/useRestoreEventForm.api";
import { isProjectFormItem, type FormOverviewItem, type MyFormScope } from "@/features/form/types/form.item.types";
import type { FormStatusFilterValue } from "@/features/form/constants/formOverview.constants";

interface UseOverviewFormBehaviorOptions {
  scope: MyFormScope;
  sort: string;
  status: FormStatusFilterValue;
  editingNow?: boolean;
}

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export function useOverviewFormBehavior({ scope, sort, status, editingNow }: UseOverviewFormBehaviorOptions) {
  const { success, error } = useRequestToast();
  const { search, debouncedSearch, onSearchChange, clearSearch } = useSearchInput();

  const {
    forms: items,
    counts,
    statusCounts,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isLoading,
    isFetching,
  } = useMyFormsService({
    scope,
    sort,
    search: debouncedSearch,
    status: status === "all" ? undefined : status,
    editingNow,
  });

  const deleteMutation = useDeleteMyForm();
  const archiveMutation = useArchiveMyForm();

  const removeItem = useCallback(
    async (id: string) => {
      try {
        await deleteMutation.mutateAsync({ formId: id });
        success("Ele fica 30 dias na lixeira antes de ser excluído de vez", "Formulário movido para a lixeira");
      } catch (e) {
        error(extractErrorMessage(e, "Não foi possível mover o formulário para a lixeira."));
      }
    },
    [deleteMutation, success, error],
  );

  const archiveItem = useCallback(
    async (id: string) => {
      try {
        await archiveMutation.mutateAsync({ formId: id });
        success("O formulário saiu das listagens ativas", "Formulário arquivado com sucesso");
      } catch (e) {
        error(extractErrorMessage(e, "Não foi possível arquivar o formulário."));
      }
    },
    [archiveMutation, success, error],
  );

  const restoreMyMutation = useRestoreMyForm();
  const restoreEventMutation = useRestoreEventForm();

  // Form de evento vai pela rota do evento (exige gerenciar recursos e evento aberto).
  const restoreItem = useCallback(
    async (item: FormOverviewItem) => {
      try {
        if (isProjectFormItem(item)) {
          await restoreEventMutation.mutateAsync({ eventId: item.eventId, formId: item.id });
          refetch();
        } else {
          await restoreMyMutation.mutateAsync({ formId: item.id });
        }
        success("O formulário voltou como rascunho", "Formulário desarquivado");
      } catch (e) {
        error(extractErrorMessage(e, "Não foi possível desarquivar o formulário."));
      }
    },
    [restoreMyMutation, restoreEventMutation, refetch, success, error],
  );

  return {
    items,
    counts,
    statusCounts,
    // `isLoading` = React Query "sem dado ainda" (primeira carga real);
    // `isFetching` cobre também refetch em background (troca de filtro/aba
    // com itens já na tela) — o renderer decide qual tratamento visual dar
    // a cada caso (skeleton cheio vs. indicador de reload) a partir de
    // `items.length`, mesmo padrão de MyEventsGrid/VirtualizedGrid.
    isLoading,
    isFetching,
    search,
    debouncedSearch,
    onSearchChange,
    clearSearch,
    refresh: refetch,
    removeItem,
    archiveItem,
    restoreItem,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  };
}
