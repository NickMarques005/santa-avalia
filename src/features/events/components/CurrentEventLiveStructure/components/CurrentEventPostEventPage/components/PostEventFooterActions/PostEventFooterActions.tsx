import React from "react";
import styles from "./PostEventFooterActions.module.scss";
import Button from "@/shared/components/controls/toggle/button/Button";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { LuArrowLeft, LuShare2 } from "react-icons/lu";
import type { EventLiveData } from "@/features/events/types/event.live.types";

interface PostEventFooterActionsProps {
  event: EventLiveData;
}

const PostEventFooterActions: React.FC<PostEventFooterActionsProps> = ({ event }) => {
  const { navigateToEventView } = useEventNavigation();

  // RDN Relatórios §10 (magic link de compartilhamento) — fora do escopo
  // desta rodada, mesma convenção de stub das demais ações de relatório.
  const handleShareResult = () => {
    console.log(`[pós-evento] compartilhar resultado (eventId=${event.id}) — Fase 2.1, fora do escopo desta rodada`);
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
        <Button scheme="neutral" variant="ghost" leftIcon={LuShare2} onClick={handleShareResult}>
          Compartilhar resultado
        </Button>
      </div>

      <p className={styles.tagline}>Ciência, conhecimento e um futuro melhor.</p>
    </div>
  );
};

export default PostEventFooterActions;
