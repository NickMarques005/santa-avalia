import { useCallback } from "react";
import { useInfoToast } from "@/shared/hooks/toast/useInfoToast";
import { useCopyToClipboard } from "@/shared/hooks/ui/useCopyToClipboard";

export const useCopyFormViewLink = () => {
  const { copied, copy } = useCopyToClipboard();
  const { show } = useInfoToast();

  const copyFormViewLink = useCallback(
    async (url: string) => {
      const ok = await copy(url);

      show(ok ? "Link copiado." : "Não foi possível copiar o link.");

      return ok;
    },
    [copy, show],
  );

  return { copied, copyFormViewLink };
};

export default useCopyFormViewLink;
