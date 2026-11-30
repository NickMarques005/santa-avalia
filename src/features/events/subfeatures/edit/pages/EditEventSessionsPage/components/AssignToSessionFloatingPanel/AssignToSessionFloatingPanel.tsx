import React, { useMemo } from "react";
import { LuCalendarPlus } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import SessionRowCard from "../cards/SessionRowCard";
import styles from "./AssignToSessionFloatingPanel.module.scss";
import { AssignToSessionFloatingPanelProps } from "./types";

// Alternativa sem drag-and-drop ao mesmo fluxo de designação do board (ver
// AssignToSessionPanelContext) — lista as sessões da página atual (mesmo
// escopo que o DnD já usa) pra escolher o destino de um único vínculo.
const AssignToSessionFloatingPanel: React.FC<AssignToSessionFloatingPanelProps> = ({
  isOpen,
  item,
  sessions,
  period,
  onClose,
  onSelectSession,
}) => {
  const candidateSessions = useMemo(
    () => sessions.filter((session) => session.id !== item?.currentSessionId),
    [sessions, item?.currentSessionId],
  );

  return (
    <BaseFloatingPanel isOpen={isOpen} onClose={onClose} height="100%" size="sm">
      <FloatingPanelHeader
        title="Adicionar a uma sessão"
        icon={LuCalendarPlus}
        subtitle={item ? `Escolha a sessão de destino para "${item.formTitle}".` : undefined}
        onClose={onClose}
      />

      <FloatingPanelContent>
        <CustomWrapper>
          {candidateSessions.length === 0 ? (
            <EmptyStateFallback
              size="compact"
              title="Nenhuma outra sessão disponível"
              description="Todas as sessões desta página já correspondem à sessão atual deste vínculo, ou não há sessões cadastradas."
            />
          ) : (
            <div className={styles.sessionList}>
              {candidateSessions.map((session) => (
                <SessionRowCard
                  key={session.id}
                  session={session}
                  period={period}
                  onClick={() => onSelectSession(session.id)}
                />
              ))}
            </div>
          )}
        </CustomWrapper>
      </FloatingPanelContent>

      <FloatingPanelFooter>
        <Button type="button" scheme="neutral" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
      </FloatingPanelFooter>
    </BaseFloatingPanel>
  );
};

export default AssignToSessionFloatingPanel;
