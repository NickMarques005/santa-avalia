import React from "react";
import styles from "./PostEventFooterActions.module.scss";
import Button from "@/shared/components/controls/toggle/button/Button";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { useCopyToClipboard } from "@/shared/hooks/ui/useCopyToClipboard";
import { useInfoToast } from "@/shared/hooks/toast/useInfoToast";
import { publicEventUrl } from "@/features/main/constants/publicEventPaths";
import { LuArrowLeft, LuShare2 } from "react-icons/lu";
import type { EventLiveData } from "@/features/events/types/event.live.types";

interface PostEventFooterActionsProps {
  event: EventLiveData;
}

const PostEventFooterActions: React.FC<PostEventFooterActionsProps> = ({ event }) => {
  const { navigateToEventView } = useEventNavigation();

  const { copy } = useCopyToClipboard();
  const { show } = useInfoToast();
  // O link público só mostra nota/ranking depois que o organizador publica os resultados (Fase 6); antes disso a
  // página pública do evento existe, mas sem resultado — então o atalho só vale publicado.
  const isPublished = Boolean(event.resultsPublishedAt);

  const handleShareResult = async () => {
    const ok = await copy(publicEventUrl(event.slug));
    show(ok ? "Link do resultado copiado." : "Não foi possível copiar o link.");
  };

  return (
    <div className={styles.footer}>
      <div className={styles.actions}>
        <Button
          scheme="neutral"
          variant="outline"
          leftIcon={LuArrowLeft}
          onClick={() => navigateToEventView(event.id)}
        >
          Voltar para o evento
        </Button>
        {/* Botão desabilitado não dispara hover: a dica vai no wrapper. */}
        <span title={isPublished ? undefined : "Disponível depois que os organizadores publicarem os resultados."}>
          <Button scheme="neutral" variant="ghost" leftIcon={LuShare2} disabled={!isPublished} onClick={handleShareResult}>
            Compartilhar resultado
          </Button>
        </span>
      </div>

      <p className={styles.tagline}>Ciência, conhecimento e um futuro melhor.</p>
    </div>
  );
};

export default PostEventFooterActions;
