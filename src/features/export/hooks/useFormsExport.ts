import { useCallback } from "react";
import { useExport } from "@/shared/lib/export/useExport";
import { buildFormsXlsxPayload, buildFormsCsvPayload } from "../adapters/formExportAdapter";
import type { FormWithSections } from "@/features/form-builder/types/form-builder-import.types";
import { XlsxThemeId } from "@/shared/lib/export/types";

export type FormExportFormat = "xlsx" | "csv";

interface UseFormsExportOptions {
  onSuccess?: (filename: string) => void;
  onError?: (error: string) => void;
}

export const useFormsExport = (options?: UseFormsExportOptions) => {
  const { exportData, isExporting } = useExport({
    onSuccess: options?.onSuccess,
    onError: options?.onError,
  });

  const exportForms = useCallback(
    async (forms: FormWithSections[], format: FormExportFormat = "xlsx", theme?: XlsxThemeId) => {
      if (format === "xlsx") {
        return exportData({
          format: "xlsx",
          payload: buildFormsXlsxPayload(forms, undefined, theme),
        });
      }
      return exportData({
        format: "csv",
        payload: buildFormsCsvPayload(forms),
      });
    },
    [exportData],
  );

  return { exportForms, isExporting } as const;
};
