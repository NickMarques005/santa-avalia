import { useCallback } from "react";
import { getEventPublicUrl } from "@/shared/constants/paths/app/event/eventPaths";
import { useCopyEventLink } from "@/features/events/hooks/useCopyEventLink";

export interface ShareEventParams {
  id: string;
  name: string;
  shortDescription?: string | null;
}

// Compartilhamento de evento — usa a Web Share API nativa (abre o share sheet
// do SO: WhatsApp, Mensagens, Email, apps instalados etc.)
export function useEventShare() {
  const { copyEventLink } = useCopyEventLink();

  const shareEvent = useCallback(
    async ({ id, name, shortDescription }: ShareEventParams) => {
      const url = getEventPublicUrl(id);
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

      return copyEventLink(id);
    },
    [copyEventLink],
  );

  return { shareEvent };
}

export default useEventShare;
