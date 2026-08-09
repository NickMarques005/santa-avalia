import { useCallback } from "react";
import { useExport } from "@/shared/lib/export/useExport";
import {
  buildUsersXlsxPayload,
  buildBinUsersXlsxPayload,
  buildUsersCsvPayload,
} from "../adapters/userExportAdapter";
import type { AppUser } from "@/features/user/types/user.types";
import { XlsxThemeId } from "@/shared/lib/export/types";

export type UserExportFormat = "xlsx" | "csv";

interface UseUsersExportOptions {
  onSuccess?: (filename: string) => void;
  onError?: (error: string) => void;
}

export const useUsersExport = (options?: UseUsersExportOptions) => {
  const { exportData, isExporting } = useExport({
    onSuccess: options?.onSuccess,
    onError: options?.onError,
  });

  const exportUsers = useCallback(
    async (users: AppUser[], format: UserExportFormat = "xlsx", theme?: XlsxThemeId) => {
      if (format === "xlsx") {
        return exportData({
          format: "xlsx",
          payload: buildUsersXlsxPayload(users, undefined, theme),
        });
      }
      return exportData({
        format: "csv",
        payload: buildUsersCsvPayload(users),
      });
    },
    [exportData],
  );

  const exportBinUsers = useCallback(
    async (users: AppUser[], format: UserExportFormat = "xlsx", theme?: XlsxThemeId) => {
      if (format === "xlsx") {
        return exportData({
          format: "xlsx",
          payload: buildBinUsersXlsxPayload(users, theme),
        });
      }
      return exportData({
        format: "csv",
        payload: buildUsersCsvPayload(users, { isBin: true }),
      });
    },
    [exportData],
  );

  return { exportUsers, exportBinUsers, isExporting } as const;
};