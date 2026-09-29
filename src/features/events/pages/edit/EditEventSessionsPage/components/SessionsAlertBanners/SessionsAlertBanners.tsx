import React, { useState } from "react";
import AlertMessage from "@/shared/components/feedback/message/AlertMessage";
import styles from "./SessionsAlertBanners.module.scss";
import { SessionsAlertBannersProps } from "./types";

// 2 banners, ambos derivados client-side de dados já buscados pela página
// (useSessionsPageData) — sem endpoint agregado novo, justificado em
// progress/RDN-3H-event-sessions.md §6. O segundo é suprimido em
// sessionMode "free" (designação é opcional/decorativa nesse modo).
const SessionsAlertBanners: React.FC<SessionsAlertBannersProps> = ({
  emptySessionsCount,
  unassignedCount,
  sessionMode,
}) => {
  const [dismissedEmpty, setDismissedEmpty] = useState(false);
  const [dismissedUnassigned, setDismissedUnassigned] = useState(false);

  const showEmpty = emptySessionsCount > 0 && !dismissedEmpty;
  const showUnassigned =
    sessionMode === "assigned" && unassignedCount > 0 && !dismissedUnassigned;

  if (!showEmpty && !showUnassigned) return null;

  return (
    <div className={styles.banners}>
      {showEmpty && (
        <AlertMessage
          variant="warning"
          title="Sessões sem nenhum item designado"
          description={`${emptySessionsCount} ${
            emptySessionsCount === 1 ? "sessão está" : "sessões estão"
          } sem nenhum projeto ou formulário designado.`}
          dismissible
          onDismiss={() => setDismissedEmpty(true)}
        />
      )}
      {showUnassigned && (
        <AlertMessage
          variant="warning"
          title="Vínculos sem sessão"
          description={`${unassignedCount} vínculo${
            unassignedCount === 1 ? "" : "s"
          } de formulário×projeto ainda não ${
            unassignedCount === 1 ? "foi designado" : "foram designados"
          } a nenhuma sessão. Como o modo de sessões deste evento é "designada", avaliação fica bloqueada até designar.`}
          dismissible
          onDismiss={() => setDismissedUnassigned(true)}
        />
      )}
    </div>
  );
};

export default SessionsAlertBanners;
