import type {
    PrintDocumentOptions,
  PrintResult,
  PrintStatus,
} from "@/shared/types/print/print.types";

// Imprime um documento HTML via iframe oculto
// Reutilizável para qualquer tipo de impressão no app
export async function printDocument(
  options: PrintDocumentOptions
): Promise<PrintResult> {
  const {
    htmlContent,
    docTitle = "Documento",
    printCss = "",
    openPreview = false,
    timeout = 12000,
    onStatusChange,
  } = options;

  const startTime = new Date().toISOString();

  try {
    onStatusChange?.("preparing");

    // Se for preview, abre em nova aba
    if (openPreview) {
      return await openPrintPreview(
        htmlContent,
        docTitle,
        printCss,
        onStatusChange
      );
    }

    onStatusChange?.("rendering");

    // Cria iframe oculto
    const iframe = createHiddenIframe();
    document.body.appendChild(iframe);

    // Escreve HTML no iframe
    const doc = iframe.contentDocument;
    if (!doc) {
      throw new Error("Não foi possível acessar o documento do iframe");
    }

    doc.open();
    doc.write(buildFullHTML(htmlContent, docTitle, printCss));
    doc.close();

    onStatusChange?.("ready");

    // Espera imagens carregarem
    await waitForImagesToLoad(doc, timeout);

    onStatusChange?.("printing");

    // Foca e imprime
    await triggerPrint(iframe);

    onStatusChange?.("completed");

    // Cleanup após delay
    setTimeout(() => {
      try {
        document.body.removeChild(iframe);
      } catch (e) {
        console.error(e);
      }
    }, 1500);

    return {
      success: true,
      status: "completed",
      timestamp: startTime,
    };
  } catch (error) {
    onStatusChange?.("error");
    return {
      success: false,
      status: "error",
      error: error as Error,
      timestamp: startTime,
    };
  }
}

/**
 * Cria iframe oculto para impressão
 */
function createHiddenIframe(): HTMLIFrameElement {
  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.right = "0";
  iframe.style.bottom = "0";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";
  iframe.style.visibility = "hidden";
  iframe.setAttribute("aria-hidden", "true");
  return iframe;
}

/**
 * Constrói HTML completo para impressão
 */
function buildFullHTML(
  content: string,
  title: string,
  customCss: string
): string {
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(title)}</title>
    <style>
      /* Reset básico */
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }
      
      html, body {
        margin: 0;
        padding: 0;
        background: #fff;
        color: #111;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
        font-size: 12pt;
        line-height: 1.5;
      }
      
      /* CSS customizado */
      ${customCss}
    </style>
  </head>
  <body>
    <div id="print-root">${content}</div>
  </body>
</html>`;
}

/**
 * Escapa HTML para prevenir XSS
 */
function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (char) => map[char]);
}

/**
 * Espera todas as imagens do documento carregarem
 */
function waitForImagesToLoad(doc: Document, timeout: number): Promise<void> {
  return new Promise<void>((resolve) => {
    let resolved = false;

    // Timeout fallback
    const timeoutId = window.setTimeout(() => {
      if (!resolved) {
        resolved = true;
        resolve();
      }
    }, timeout);

    try {
      const imgs = Array.from(doc.images || []);

      if (imgs.length === 0) {
        clearTimeout(timeoutId);
        resolved = true;
        resolve();
        return;
      }

      let loaded = 0;
      const total = imgs.length;

      const checkComplete = () => {
        loaded++;
        if (!resolved && loaded >= total) {
          clearTimeout(timeoutId);
          resolved = true;
          resolve();
        }
      };

      imgs.forEach((img) => {
        if (img.complete) {
          checkComplete();
        } else {
          img.addEventListener("load", checkComplete, { once: true });
          img.addEventListener("error", checkComplete, { once: true });
        }
      });
    } catch (err) {
        console.error(err);
      // Fallback em caso de erro
      clearTimeout(timeoutId);
      if (!resolved) {
        resolved = true;
        resolve();
      }
    }
  });
}

// Dispara a impressão do iframe (inlineFrame - janela que exibe conteúdo de uma URL externa ou local)
function triggerPrint(iframe: HTMLIFrameElement): Promise<void> {
  return new Promise((resolve) => {
    try {
      iframe.contentWindow?.focus();

      // Pequeno delay antes de chamar print()
      setTimeout(() => {
        try {
          iframe.contentWindow?.print();
        } catch (err) {
          console.error("Erro ao chamar print():", err);
        }
        resolve();
      }, 50);
    } catch (err) {
      console.error("Erro ao focar iframe:", err);
      resolve();
    }
  });
}

// Abre preview em nova aba
function openPrintPreview(
  htmlContent: string,
  docTitle: string,
  printCss: string,
  onStatusChange?: (status: PrintStatus) => void
): Promise<PrintResult> {
  return new Promise((resolve) => {
    onStatusChange?.("preparing");

    const newWindow = window.open("", "_blank");

    if (!newWindow) {
      onStatusChange?.("error");
      resolve({
        success: false,
        status: "error",
        error: new Error(
          "Não foi possível abrir nova aba para preview. Verifique o bloqueador de pop-ups."
        ),
        timestamp: new Date().toISOString(),
      });
      return;
    }

    onStatusChange?.("rendering");

    newWindow.document.write(buildFullHTML(htmlContent, docTitle, printCss));
    newWindow.document.close();

    onStatusChange?.("completed");

    resolve({
      success: true,
      status: "completed",
      timestamp: new Date().toISOString(),
    });
  });
}

// Helper: Gera CSS básico para @media print
export function generateBasicPrintCSS(
  pageSize: "A4" | "Letter" = "A4"
): string {
  const margins = pageSize === "A4" ? "16mm" : "0.75in";

  return `
    @page {
      size: ${pageSize};
      margin: ${margins};
    }
    
    @media print {
      body {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      
      .no-print {
        display: none !important;
      }
      
      .page-break-before {
        page-break-before: always;
      }
      
      .page-break-after {
        page-break-after: always;
      }
      
      .avoid-break {
        page-break-inside: avoid;
      }
    }
  `;
}
