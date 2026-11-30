import { useCallback, useState } from "react";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { formatCount } from "@/shared/utils/string/pluralize";
import type { FormBinItem } from "@/features/form/types/formBin.types";
import type { FormBinBehavior } from "./useFormBinBehavior";

const errorMessage = (err: unknown, fallback: string) => (err instanceof Error && err.message ? err.message : fallback);

// Ações da lixeira de formulários. Restaurar é reversível (vai direto, com toast); excluir de vez, restaurar tudo e
// esvaziar passam por confirmação — mesmo desenho da lixeira de relatórios.
export function useFormBinActions({ mutations, selection }: Pick<FormBinBehavior, "mutations" | "selection">) {
  const toast = useRequestToast();

  const deletePanel = useOverlayPanelToggle<FormBinItem>();
  const bulkDeletePanel = useOverlayPanelToggle();
  const restoreAllPanel = useOverlayPanelToggle();
  const emptyBinPanel = useOverlayPanelToggle();

  // Ids com operação em andamento (opacidade no card)
  const [pendingIds, setPendingIds] = useState<Set<string>>(new Set());
  const withPending = useCallback(async (ids: string[], run: () => Promise<void>) => {
    setPendingIds(new Set(ids));
    try {
      await run();
    } finally {
      setPendingIds(new Set());
    }
  }, []);

  const handleRestore = useCallback(
    (item: FormBinItem) =>
      withPending([item.id], async () => {
        try {
          await mutations.restore.mutateAsync(item.id);
          toast.success(`"${item.title}" voltou como rascunho.`, "Formulário restaurado");
        } catch (err) {
          toast.error(errorMessage(err, "Erro ao restaurar o formulário."));
        }
      }),
    [withPending, mutations.restore, toast],
  );

  const handleBulkRestore = useCallback(() => {
    const ids = Array.from(selection.selectedIds);
    if (ids.length === 0) return;
    return withPending(ids, async () => {
      try {
        const result = await mutations.restoreMany.mutateAsync(ids);
        toast.success(
          `${formatCount(result.data?.restoredCount ?? ids.length, "formulário voltou", "formulários voltaram")} como rascunho.`,
          "Formulários restaurados",
        );
        selection.exitSelectionMode();
      } catch (err) {
        toast.error(errorMessage(err, "Erro ao restaurar os formulários."));
      }
    });
  }, [selection, withPending, mutations.restoreMany, toast]);

  const handleConfirmRestoreAll = useCallback(async () => {
    restoreAllPanel.close();
    try {
      const result = await mutations.restoreAll.mutateAsync();
      toast.success(
        `${formatCount(result.data?.restoredCount ?? 0, "formulário voltou", "formulários voltaram")} como rascunho.`,
        "Lixeira restaurada",
      );
    } catch (err) {
      toast.error(errorMessage(err, "Erro ao restaurar os formulários."));
    }
  }, [restoreAllPanel, mutations.restoreAll, toast]);

  const handleConfirmPermanentDelete = useCallback(async () => {
    const item = deletePanel.payload;
    if (!item) return;
    deletePanel.close();
    await withPending([item.id], async () => {
      try {
        await mutations.permanentDelete.mutateAsync(item.id);
        toast.success(`"${item.title}" foi excluído definitivamente.`);
      } catch (err) {
        toast.error(errorMessage(err, "Erro ao excluir o formulário."));
      }
    });
  }, [deletePanel, withPending, mutations.permanentDelete, toast]);

  const handleConfirmBulkDelete = useCallback(async () => {
    const ids = Array.from(selection.selectedIds);
    if (ids.length === 0) return;
    bulkDeletePanel.close();
    await withPending(ids, async () => {
      try {
        const result = await mutations.permanentDeleteMany.mutateAsync(ids);
        toast.success(`${formatCount(result.data?.deletedCount ?? ids.length, "formulário excluído", "formulários excluídos")} definitivamente.`);
        selection.exitSelectionMode();
      } catch (err) {
        toast.error(errorMessage(err, "Erro ao excluir os formulários."));
      }
    });
  }, [selection, bulkDeletePanel, withPending, mutations.permanentDeleteMany, toast]);

  const handleConfirmEmptyBin = useCallback(async () => {
    emptyBinPanel.close();
    try {
      const result = await mutations.emptyBin.mutateAsync();
      toast.success(`Lixeira esvaziada: ${formatCount(result.data?.deletedCount ?? 0, "formulário excluído", "formulários excluídos")}.`);
    } catch (err) {
      toast.error(errorMessage(err, "Erro ao esvaziar a lixeira."));
    }
  }, [emptyBinPanel, mutations.emptyBin, toast]);

  return {
    pendingIds,
    deletePanel,
    bulkDeletePanel,
    restoreAllPanel,
    emptyBinPanel,
    handleRestore,
    handleBulkRestore,
    handleConfirmRestoreAll,
    handleConfirmPermanentDelete,
    handleConfirmBulkDelete,
    handleConfirmEmptyBin,
  };
}
