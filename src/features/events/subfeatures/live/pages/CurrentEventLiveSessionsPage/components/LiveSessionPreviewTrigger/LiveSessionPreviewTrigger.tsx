import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import useBreakpointDown from "@/shared/hooks/ui/useBreakpointDown";
import { useCurrentEventLive } from "@/features/events/subfeatures/live/contexts/CurrentLiveEventContext";
import { useEventNavigation } from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import DefaultDrawer from "@/shared/components/overlay/drawer/DefaultDrawer";
import LiveSessionCard, { LiveSessionCardVariant } from "../LiveSessionCard/LiveSessionCard";
import LiveSessionDetailsPanel from "../LiveSessionDetailsPanel/LiveSessionDetailsPanel";
import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";
import styles from "./LiveSessionPreviewTrigger.module.scss";

interface LiveSessionPreviewTriggerProps {
  group: OccurrenceEvaluationGroup;
  // Demais sessões do mesmo dia (exclui a própria) — vira "Sessões da mesma
  // etapa" no painel de detalhes.
  siblingGroups?: OccurrenceEvaluationGroup[];
  variant?: LiveSessionCardVariant;
  // Deep-link (?sessionId=X) — abre o painel de detalhes já na montagem.
  isFocused?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

// Card de sessão que abre o painel de detalhe no clique (sem hover). O painel é um DefaultDrawer: lateral
// direita em telas normais, gaveta inferior a partir de isMobileLargeDown.
//
// Botão e <DefaultDrawer> são irmãos de propósito. O drawer é portalizado, mas eventos sintéticos do React
// sobem pela árvore de componentes, não pelo DOM: com o onClick de abrir num ancestral comum, o clique no
// backdrop subiria até ele e reabriria o painel.
const LiveSessionPreviewTrigger: React.FC<LiveSessionPreviewTriggerProps> = ({
  group,
  siblingGroups,
  variant = "track",
  isFocused = false,
  className,
  style,
}) => {
  const isMobileLargeDown = useBreakpointDown("mobileLarge");
  const { eventId } = useCurrentEventLive();
  const { navigateToEventLiveProjectDetail } = useEventNavigation();

  const [isOpen, setIsOpen] = useState(false);
  const [, setSearchParams] = useSearchParams();

  // Abre toda vez que a URL passa a apontar para esta sessão (deep-link ou "Sessões da mesma etapa").
  useEffect(() => {
    if (isFocused) setIsOpen(true);
  }, [isFocused]);

  // Fechar tira o ?sessionId= desta sessão: escolher a mesma sessão de novo precisa mudar a URL para reabrir.
  const close = () => {
    setIsOpen(false);
    if (!isFocused) return;
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete("sessionId");
        return next;
      },
      { replace: true },
    );
  };

  const handleProjectClick = (projectId: string) => {
    if (!eventId) return;
    // Sem limpar a URL: voltar do projeto reabre esta sessão.
    setIsOpen(false);
    navigateToEventLiveProjectDetail(eventId, projectId);
  };

  return (
    <div className={styles.wrapper} data-session-id={group.occurrence.id}>
      <div
        className={styles.trigger}
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        aria-label="Ver detalhes da sessão"
        onClick={() => setIsOpen((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsOpen((prev) => !prev);
          }
        }}
      >
        <LiveSessionCard group={group} variant={variant} isActive={isOpen} className={className} style={style} />
      </div>

      <DefaultDrawer
        open={isOpen}
        onClose={close}
        side={isMobileLargeDown ? "bottom" : "right"}
        width="420px"
        variant="light"
        rounded={isMobileLargeDown}
        showDragHandle={isMobileLargeDown}
        draggable={false}
      >
        <LiveSessionDetailsPanel
          group={group}
          siblingGroups={siblingGroups}
          onProjectClick={handleProjectClick}
          onClose={close}
        />
      </DefaultDrawer>
    </div>
  );
};

export default LiveSessionPreviewTrigger;
