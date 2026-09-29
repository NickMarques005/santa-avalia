import { useCallback, useState } from "react";

interface UseCopyToClipboardOptions {
  // tempo em ms que o estado "copied" fica true antes de resetar
  resetAfterMs?: number;
}

interface UseCopyToClipboardResult {
  copied: boolean;
  copy: (text: string) => Promise<boolean>;
}

// Hook puro de clipboard — não sabe nada sobre toast ou UI. Cada consumidor
// decide o que fazer com o resultado (mostrar toast, trocar ícone, etc).
export const useCopyToClipboard = (
  options: UseCopyToClipboardOptions = {},
): UseCopyToClipboardResult => {
  const { resetAfterMs = 2000 } = options;
  const [copied, setCopied] = useState(false);

  const copy = useCallback(
    async (text: string): Promise<boolean> => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          // fallback para contextos não seguros (http) ou browsers antigos
          const textarea = document.createElement("textarea");
          textarea.value = text;
          textarea.style.position = "fixed";
          textarea.style.opacity = "0";
          document.body.appendChild(textarea);
          textarea.focus();
          textarea.select();
          document.execCommand("copy");
          document.body.removeChild(textarea);
        }

        setCopied(true);
        window.setTimeout(() => setCopied(false), resetAfterMs);
        return true;
      } catch {
        setCopied(false);
        return false;
      }
    },
    [resetAfterMs],
  );

  return { copied, copy };
};
