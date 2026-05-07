import { useCallback } from "react";
import ReactDOMServer from "react-dom/server";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { printDocument } from "@/shared/utils/print/printDocument";
import type { PrintResult } from "@/shared/types/print/print.types";
import type { FormPrintOptions, PrintableForm as PrintableFormType } from "@/shared/types/features/form/form-print.types";
import { getPrintableFormStats, preparePrintableData } from "@/shared/utils/print/preparePrintableFormData";
import { PrintableForm } from "@/shared/components/utility/print/form";
import { generateFormPrintCSS } from "@/shared/utils/print/generateFormPrintCss";
import { usePrint } from "@/app/contexts/global/feature/PrintContext";

// Retorno do hook
interface UseFormPrintingHandlingReturn {
  // Estado
  canPrint: boolean;
  isPreparingPrint: boolean;
  isPrinting: boolean;

  // Actions principais
  prepareFormForPrint: () => void; // Prepara e abre painel de opções
  executeFormPrint: (options: FormPrintOptions) => Promise<void>; // Executa impressão
  previewForm: (options: FormPrintOptions) => Promise<void>; // Preview

  // Helpers
  getFormStats: () => ReturnType<typeof getPrintableFormStats> | null;
  getPrintableData: (options: FormPrintOptions) => PrintableFormType | null;
}

// Hook para gerenciar impressão de formulários
export const useFormPrintingHandling = (): UseFormPrintingHandlingReturn => {
  // Store do formulário
  const formData = useFormBuilderStore((state) => state.formData);

  // Print context
  const { state, setStatus, setError, openPrintOptionsPanel, formOptions } = usePrint();

  // Verifica se pode imprimir
  const canPrint = Boolean(
    formData &&
    formData.sections &&
    formData.sections.length > 0
  );

  // Estados derivados
  const isPreparingPrint = ["preparing", "rendering"].includes(state.status);
  const isPrinting = state.status === "printing";

  // Preparar dados do formulário
  const getPrintableData = useCallback(
    (options: FormPrintOptions): PrintableFormType | null => {
      if (!formData) {
        console.warn("useFormPrintingHandling: Nenhum formulário carregado");
        return null;
      }

      try {
        return preparePrintableData(formData, options);
      } catch (error) {
        console.error("useFormPrintingHandling: Erro ao preparar dados", error);
        return null;
      }
    },
    [formData]
  );

  // Obtém estatísticas do formulário
  const getFormStats = useCallback(() => {
    const printableData = getPrintableData(formOptions);
    if (!printableData) return null;
    return getPrintableFormStats(printableData);
  }, [getPrintableData, formOptions]);

  // Prepara formulário e abre painel de opções
  const prepareFormForPrint = useCallback(() => {
    if (!canPrint) {
      console.warn("useFormPrintingHandling: Não é possível imprimir (formulário vazio)");
      return;
    }

    console.log("📄 Preparando formulário para impressão...");

    // Valida se os dados podem ser preparados
    const testData = getPrintableData(formOptions);
    if (!testData) {
      setError(new Error("Não foi possível preparar o formulário para impressão"));
      return;
    }

    // Abre painel de opções
    openPrintOptionsPanel("form");
  }, [canPrint, getPrintableData, formOptions, openPrintOptionsPanel, setError]);

  // Executa a impressão com as opções escolhidas
  const executeFormPrint = useCallback(
    async (options: FormPrintOptions): Promise<void> => {
      if (!canPrint) {
        console.warn("useFormPrintingHandling: Não é possível imprimir");
        return;
      }

      setStatus("preparing");

      try {
        // Prepara dados
        const printableData = getPrintableData(options);
        if (!printableData) {
          throw new Error("Não foi possível preparar os dados do formulário para impressão");
        }

        setStatus("rendering");

        // Renderiza componente React para HTML string
        const htmlContent = ReactDOMServer.renderToStaticMarkup(
          <PrintableForm form={printableData} options={options} />
        );

        // Gera CSS customizado
        const printCss = generateFormPrintCSS(options);

        // Imprime usando o utilitário genérico
        const result: PrintResult = await printDocument({
          htmlContent,
          docTitle: printableData.metadata.title || "Formulário",
          printCss,
          openPreview: false,
          timeout: 15000,
          onStatusChange: setStatus,
        });

        if (!result.success) {
          throw result.error || new Error("Erro desconhecido ao imprimir");
        }

        setStatus("completed");
        console.log("✅ Formulário impresso com sucesso");
      } catch (error) {
        console.error("❌ Erro ao imprimir formulário:", error);
        setStatus("error");
        setError(error as Error);
        throw error;
      }
    },
    [canPrint, getPrintableData, setStatus, setError]
  );

  // Abre preview do formulário em nova aba
  const previewForm = useCallback(
    async (options: FormPrintOptions): Promise<void> => {
      if (!canPrint) {
        console.warn("useFormPrintingHandling: Não é possível visualizar");
        return;
      }

      setStatus("preparing");

      try {
        const printableData = getPrintableData(options);
        if (!printableData) {
          throw new Error("Não foi possível preparar os dados para visualização");
        }

        setStatus("rendering");

        const htmlContent = ReactDOMServer.renderToStaticMarkup(
          <PrintableForm form={printableData} options={options} />
        );

        const printCss = generateFormPrintCSS(options);

        const result: PrintResult = await printDocument({
          htmlContent,
          docTitle: `${printableData.metadata.title || "Formulário"} - Preview`,
          printCss,
          openPreview: true,
          onStatusChange: setStatus,
        });

        if (!result.success) {
          throw result.error || new Error("Erro ao abrir preview");
        }

        setStatus("completed");
        console.log("✅ Preview aberto com sucesso");
      } catch (error) {
        console.error("❌ Erro ao visualizar formulário:", error);
        setStatus("error");
        setError(error as Error);
        throw error;
      }
    },
    [canPrint, getPrintableData, setStatus, setError]
  );

  return {
    // Estado
    canPrint,
    isPreparingPrint,
    isPrinting,

    // Actions
    prepareFormForPrint,
    executeFormPrint,
    previewForm,

    // Helpers
    getFormStats,
    getPrintableData,
  };
};