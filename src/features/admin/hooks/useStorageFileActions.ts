import { useCallback } from "react";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { requestToastService } from "@/resources/toast/requestToastService";
import { infoToastService } from "@/resources/toast/infoToastService";
import { getStorageSignedUrl, useDeleteStorageFiles } from "@/features/admin/services/operations/adminStorage.api";
import { formatBytes } from "@/features/admin/helpers/formatOps";
import type { StorageFileItem } from "@/features/admin/types/adminOperations.types";

// Abrir (URL assinada curta) e apagar (com confirmação) arquivos — usado pelas abas Visão geral, Navegar e Órfãos.
export const useStorageFileActions = () => {
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const deleteMutation = useDeleteStorageFiles();

  const openFile = useCallback(async (file: StorageFileItem) => {
    try {
      window.open(await getStorageSignedUrl(file.key), "_blank", "noopener,noreferrer");
    } catch {
      requestToastService.error("Não foi possível abrir o arquivo.");
    }
  }, []);

  // Um clique em âncora por arquivo (URL assinada curta), com um respiro entre eles para o navegador não bloquear.
  const downloadFiles = useCallback(async (files: StorageFileItem[]) => {
    try {
      for (const file of files) {
        const link = document.createElement("a");
        link.href = await getStorageSignedUrl(file.key);
        link.download = file.name;
        link.rel = "noopener noreferrer";
        link.click();
        if (files.length > 1) await new Promise((resolve) => setTimeout(resolve, 400));
      }
    } catch {
      requestToastService.error("Não foi possível baixar o arquivo.");
    }
  }, []);

  // O servidor reconfere o banco: o que ainda estiver em uso é mantido, a não ser que o admin confirme o risco.
  const deleteFiles = useCallback(
    (files: StorageFileItem[], opts?: { onDone?: () => void }) => {
      if (files.length === 0) return;
      const total = files.reduce((sum, file) => sum + file.sizeBytes, 0);
      const single = files.length === 1;

      void confirmAndRun(
        async () => {
          try {
            const response = await deleteMutation.mutateAsync({ keys: files.map((file) => file.key) });
            const result = response.data;
            if (result && result.skippedInUse.length > 0) {
              infoToastService.show(`${result.skippedInUse.length} arquivo(s) não foram apagados porque ainda estão em uso.`);
            }
            if (result && result.deleted.length > 0) {
              requestToastService.success(`${result.deleted.length} arquivo(s) apagado(s).`);
            }
            opts?.onDone?.();
          } catch {
            requestToastService.error("Não foi possível apagar os arquivos.");
          }
        },
        {
          title: single ? "Apagar este arquivo?" : `Apagar ${files.length} arquivos?`,
          description: single
            ? `“${files[0].label ?? files[0].name}” (${formatBytes(total)}) será removido do armazenamento. Essa ação não pode ser desfeita.`
            : `${files.length} arquivos (${formatBytes(total)}) serão removidos do armazenamento. Essa ação não pode ser desfeita. Arquivos ainda em uso são mantidos automaticamente.`,
          danger: true,
          confirmText: "Apagar",
        },
      );
    },
    [confirmAndRun, deleteMutation],
  );

  return { openFile, downloadFiles, deleteFiles, confirmationProps, isDeleting: deleteMutation.isPending };
};
