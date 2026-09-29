import { getEventPublicUrl } from "@/shared/constants/paths/app/event/eventPaths";
import { useInfoToast } from "@/shared/hooks/toast/useInfoToast";
import { useCopyToClipboard } from "@/shared/hooks/ui/useCopyToClipboard";
import { useCallback } from "react";

export const useCopyEventLink = () => {
  const { copied, copy } = useCopyToClipboard();
  const { show } = useInfoToast();

  const copyEventLink = useCallback(
    async (id: string) => {
      const ok = await copy(getEventPublicUrl(id));

      show(ok ? "Link do evento copiado." : "Não foi possível copiar o link.");

      return ok;
    },
    [copy, show],
  );

  return { copied, copyEventLink };
};