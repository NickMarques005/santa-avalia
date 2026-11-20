import { getEventViewPath } from "@/shared/constants/paths/app/event/eventPaths";
import { eventViewPath } from "@/features/main/constants/publicEventPaths";
import { useInfoToast } from "@/shared/hooks/toast/useInfoToast";
import { useCopyToClipboard } from "@/shared/hooks/ui/useCopyToClipboard";
import { useCallback } from "react";

export interface EventLinkTarget {
  id: string;
  slug?: string | null;
  isPublished?: boolean | null;
}

// Link para copiar/compartilhar: a página pública (/eventos/:slug) quando o evento está publicado;
// rascunho não tem página pública, então fica o link do app (só a equipe abre).
export const getEventShareUrl = ({ id, slug, isPublished }: EventLinkTarget): string =>
  `${window.location.origin}${slug && isPublished ? eventViewPath(slug) : getEventViewPath(id)}`;

export const useCopyEventLink = () => {
  const { copied, copy } = useCopyToClipboard();
  const { show } = useInfoToast();

  const copyEventLink = useCallback(
    async (event: EventLinkTarget) => {
      const ok = await copy(getEventShareUrl(event));

      show(ok ? "Link do evento copiado." : "Não foi possível copiar o link.");

      return ok;
    },
    [copy, show],
  );

  return { copied, copyEventLink };
};
