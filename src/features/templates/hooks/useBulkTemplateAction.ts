import { useCallback, useState } from "react";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useTemplateSelection } from "@/features/templates/contexts/TemplateSelectionContext";
import { useTemplateBulkServiceRegistry } from "./useTemplateBulkServiceRegistry";
import { TEMPLATES_TAB_TYPES } from "@/features/templates/constants/desktopTemplatesTab.options";

const INTENT_LABEL: Record<"archive" | "delete", { verb: string; done: string }> = {
  archive: { verb: "arquivar", done: "arquivado(s)" },
  delete: { verb: "excluir", done: "removido(s)" },
};

/**
 * Executa o pendingIntent (archive/delete) do TemplateSelectionContext
 * contra todos os tipos com seleção não-vazia E serviço registrado (ver
 * useTemplateBulkServiceRegistry) — hoje só "disciplines". Tipos sem
 * serviço registrado são ignorados silenciosamente (form/report ainda não
 * têm backend, não é um erro do usuário).
 */
export function useBulkTemplateAction() {
  const { pendingIntent, cancelBulkIntent, getSelection, countsByType } =
    useTemplateSelection();
  const registry = useTemplateBulkServiceRegistry();
  const { success, error } = useRequestToast();
  const [isRunning, setIsRunning] = useState(false);

  const totalSelected = TEMPLATES_TAB_TYPES.reduce(
    (sum, tab) => sum + countsByType[tab],
    0,
  );

  const confirm = useCallback(async () => {
    if (!pendingIntent) return;
    const label = INTENT_LABEL[pendingIntent];

    setIsRunning(true);
    try {
      let succeededCount = 0;
      let failedCount = 0;

      for (const tab of TEMPLATES_TAB_TYPES) {
        const service = registry[tab];
        const ids = Array.from(getSelection(tab).selectedIds);
        if (!service || ids.length === 0) continue;

        const run = pendingIntent === "archive" ? service.bulkArchive : service.bulkDelete;
        const result = await run(ids);
        const succeededIds = result.archived ?? result.deleted ?? [];
        succeededCount += succeededIds.length;
        failedCount += result.failed.length;
      }

      if (succeededCount > 0) {
        success(
          failedCount > 0
            ? `${succeededCount} template(s) ${label.done}, ${failedCount} falharam.`
            : `${succeededCount} template(s) ${label.done}.`,
          "Ação concluída com sucesso",
        );
      } else if (failedCount > 0) {
        error(`Não foi possível ${label.verb} os templates selecionados.`);
      }

      cancelBulkIntent();
    } catch (e) {
      error(
        e instanceof Error && e.message
          ? e.message
          : `Não foi possível ${label.verb} os templates selecionados.`,
      );
    } finally {
      setIsRunning(false);
    }
  }, [pendingIntent, registry, getSelection, cancelBulkIntent, success, error]);

  return {
    pendingIntent,
    totalSelected,
    countsByType,
    isRunning,
    confirm,
    cancel: cancelBulkIntent,
  } as const;
}
