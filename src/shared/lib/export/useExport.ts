/**
 * useExport.ts
 *
 * Hook central de exportação.
 * Orquestra os drivers (xlsx, csv, pdf) de forma assíncrona,
 * expondo estado de loading e resultado.
 */

import { useState, useCallback } from "react";
import type {
  ExportResult,
  UseExportOptions,
  XlsxExportPayload,
  CsvExportPayload,
  PdfTableExportPayload,
} from "./types";
import { csvDriver } from "./drivers/csvDriver";

// xlsx-js-style (~1,5 MB) e jspdf só são baixados na hora de exportar, não junto da página que oferece o botão.
const loadXlsxDriver = () => import("./drivers/xlsxDriver").then((m) => m.xlsxDriver);
const loadPdfDriver = () => import("./drivers/pdfDriver").then((m) => m.pdfDriver);

interface ExportXlsx {
  format: "xlsx";
  payload: XlsxExportPayload;
}

interface ExportCsv {
  format: "csv";
  payload: CsvExportPayload;
}

interface ExportPdf {
  format: "pdf";
  payload: PdfTableExportPayload;
}

export type ExportRequest = ExportXlsx | ExportCsv | ExportPdf;

export const useExport = (options?: UseExportOptions) => {
  const [isExporting, setIsExporting] = useState(false);
  const [lastResult, setLastResult] = useState<ExportResult | null>(null);

  const exportData = useCallback(
    async (request: ExportRequest): Promise<ExportResult> => {
      setIsExporting(true);
      setLastResult(null);

      try {
        const xlsxDriver = request.format === "xlsx" ? await loadXlsxDriver() : null;
        const pdfDriver = request.format === "pdf" ? await loadPdfDriver() : null;

        // Drivers são síncronos internamente, mas rodamos em micro-task
        // para não travar a UI durante a serialização de datasets grandes
        await new Promise<void>((resolve, reject) => {
          setTimeout(() => {
            try {
              switch (request.format) {
                case "xlsx":
                  xlsxDriver!(request.payload);
                  break;
                case "csv":
                  csvDriver(request.payload);
                  break;
                case "pdf":
                  pdfDriver!(request.payload);
                  break;
              }
              resolve();
            } catch (err) {
              reject(err);
            }
          }, 0);
        });

        const filename =
          request.format === "xlsx"
            ? `${request.payload.filename}.xlsx`
            : request.format === "csv"
              ? `${request.payload.filename}.csv`
              : `${request.payload.filename}.pdf`;

        const result: ExportResult = { success: true, filename };
        setLastResult(result);
        options?.onSuccess?.(filename);
        return result;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Erro desconhecido ao exportar";
        const result: ExportResult = { success: false, error: message };
        setLastResult(result);
        options?.onError?.(message);
        return result;
      } finally {
        setIsExporting(false);
      }
    },
    [options],
  );

  return {
    exportData,
    isExporting,
    lastResult,
  } as const;
};