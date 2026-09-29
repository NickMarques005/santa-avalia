import { useCallback } from "react";
import { useCopyFormViewLink } from "./useCopyFormViewLink";

export interface ShareFormViewParams {
  url: string;
  title?: string;
}

// Compartilhamento do link de visualização (Modo Leitura) de um formulário —
// usa a Web Share API nativa (abre o share sheet do SO: WhatsApp, Mensagens,
// Email, apps instalados etc.), com fallback para copiar o link (mesmo
// padrão de `useEventShare`).
export function useFormViewShare() {
  const { copyFormViewLink } = useCopyFormViewLink();

  const shareFormView = useCallback(
    async ({ url, title }: ShareFormViewParams) => {
      const canUseNativeShare =
        typeof navigator !== "undefined" && typeof navigator.share === "function";

      if (canUseNativeShare) {
        try {
          await navigator.share({ title, url });
          return true;
        } catch (err) {
          // usuário fechou o share sheet sem escolher nada
          if (err instanceof DOMException && err.name === "AbortError") {
            return false;
          }
          // qualquer outra falha do share nativo (raro) — cai pro fallback
        }
      }

      return copyFormViewLink(url);
    },
    [copyFormViewLink],
  );

  return { shareFormView };
}

export default useFormViewShare;
