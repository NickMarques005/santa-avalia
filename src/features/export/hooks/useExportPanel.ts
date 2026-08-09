import { useState, useCallback } from "react";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import { useUsersExport, type UserExportFormat } from "./useUsersExport";
import type { AppUser } from "@/features/user/types/user.types";
import { XlsxThemeId } from "@/shared/lib/export/types";

export type ExportTarget = "users" | "binUsers";

interface UseExportPanelOptions {
  onSuccess?: (filename: string) => void;
  onError?: (error: string) => void;
}

// Hook central que orquestra: abertura do painel de tema, seleção de tema e disparo da exportação.
// Evita que cada feature precise juntar useOverlayPanelToggle + useUsersExport manualmente.
export const useExportPanel = (options?: UseExportPanelOptions) => {
  const panel = useOverlayPanelToggle<ExportTarget>();
  const [selectedTheme, setSelectedTheme] = useState<XlsxThemeId>("none");
  const [pendingUsers, setPendingUsers]   = useState<AppUser[]>([]);
  const [pendingFormat, setPendingFormat] = useState<UserExportFormat>("xlsx");

  const { exportUsers, exportBinUsers, isExporting } = useUsersExport({
    onSuccess: (filename) => {
      options?.onSuccess?.(filename);
    },
    onError: options?.onError,
  });

  // Abre o painel de escolha de tema antes de exportar.
  // Para CSV não há tema — exporta direto sem abrir o painel.
  const openExportPanel = useCallback(
    (target: ExportTarget, users: AppUser[], format: UserExportFormat = "xlsx") => {
      if (format === "csv") {
        if (target === "binUsers") return exportBinUsers(users, "csv");
        return exportUsers(users, "csv");
      }
      setPendingUsers(users);
      setPendingFormat(format);
      panel.open(target);
    },
    [panel, exportUsers, exportBinUsers],
  );

  // Chamado pelo painel ao confirmar — recebe o tema escolhido pelo usuário.
  const confirmExport = useCallback(
    async (theme: XlsxThemeId) => {
      const target = panel.payload;
      if (!target) return;

      panel.close();
      setSelectedTheme(theme);

      if (target === "binUsers") {
        return exportBinUsers(pendingUsers, pendingFormat, theme);
      }
      return exportUsers(pendingUsers, pendingFormat, theme);
    },
    [panel, pendingUsers, pendingFormat, exportUsers, exportBinUsers],
  );

  const closePanel = useCallback(() => panel.close(), [panel]);

  return {
    // Estado do painel
    isPanelOpen: panel.isOpen,
    exportTarget: panel.payload,
    selectedTheme,
    isExporting,

    // Ações
    openExportPanel,
    confirmExport,
    closePanel,

    // Controle de tema (para o painel poder atualizar o preview sem confirmar)
    setSelectedTheme,
  } as const;
};