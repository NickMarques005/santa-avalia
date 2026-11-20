import { useCallback } from "react";
import { getEventShareUrl, useCopyEventLink, type EventLinkTarget } from "@/features/events/hooks/useCopyEventLink";

export interface ShareEventParams extends EventLinkTarget {
  name: string;
  shortDescription?: string | null;
}

// Compartilhamento de evento — usa a Web Share API nativa (abre o share sheet
// do SO: WhatsApp, Mensagens, Email, apps instalados etc.)
export function useEventShare() {
  const { copyEventLink } = useCopyEventLink();

  const shareEvent = useCallback(
    async ({ name, shortDescription, ...target }: ShareEventParams) => {
      const url = getEventShareUrl(target);
      const canUseNativeShare =
        typeof navigator !== "undefined" && typeof navigator.share === "function";

      if (canUseNativeShare) {
        try {
          await navigator.share({
            title: name,
            text: shortDescription ?? undefined,
            url,
          });
          return true;
        } catch (err) {
          // usuário fechou o share sheet sem escolher nada
          if (err instanceof DOMException && err.name === "AbortError") {
            return false;
          }
          // qualquer outra falha do share nativo (raro) — cai pro fallback
        }
      }

      return copyEventLink(target);
    },
    [copyEventLink],
  );

  return { shareEvent };
}

export default useEventShare;
