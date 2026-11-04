import React, { useState } from "react";
import { LuCalendarClock } from "react-icons/lu";
import AlertMessage from "@/shared/components/feedback/message/AlertMessage";
import Button from "@/shared/components/controls/toggle/button/Button";
import styles from "./SessionsAlertBanners.module.scss";
import { SessionsAlertBannersProps } from "./types";

// 3 banners, todos derivados de dados já buscados pela página
// (useSessionsPageData) — sem endpoint agregado novo, justificado em
// progress/RDN-3H-event-sessions.md §6 (a contagem de desatualizadas vem de
// `meta.counts` da própria listagem). O segundo é suprimido em sessionMode
// "free" (designação é opcional/decorativa nesse modo). O terceiro fica
// visível enquanto o filtro "só desatualizadas" está ligado, para dar o
// caminho de volta mesmo depois de dispensado.
const SessionsAlertBanners: React.FC<SessionsAlertBannersProps> = ({
  emptySessionsCount,
  unassignedCount,
  sessionMode,
  outdatedCount,
  isShowingOutdatedOnly,
  onToggleOutdatedOnly,
}) => {
  const [dismissedEmpty, setDismissedEmpty] = useState(false);
  const [dismissedUnassigned, setDismissedUnassigned] = useState(false);
  const [dismissedOutdated, setDismissedOutdated] = useState(false);

  const showEmpty = emptySessionsCount > 0 && !dismissedEmpty;
  const showUnassigned =
    sessionMode === "assigned" && unassignedCount > 0 && !dismissedUnassigned;
  const showOutdated = outdatedCount > 0 && (!dismissedOutdated || isShowingOutdatedOnly);

  if (!showEmpty && !showUnassigned && !showOutdated) return null;

  return (
    <div className={styles.banners}>
      {showOutdated && (
        <AlertMessage
          variant="warning"
          icon={LuCalendarClock}
          title="Sessões desatualizadas"
          description={
            <div className={styles.outdatedBody}>
              <span>
                {outdatedCount} {outdatedCount === 1 ? "sessão ficou desatualizada" : "sessões ficaram desatualizadas"}{" "}
                porque a data ou o horário do período mudou, mas {outdatedCount === 1 ? "tinha" : "tinham"}{" "}
                informações ou itens designados. Sincronize com uma sessão atual para reaproveitá-los, copie
                só o que precisar ou remova.
              </span>
              <Button
                variant="outline"
                scheme="neutral"
                size="sm"
                onClick={onToggleOutdatedOnly}
              >
                {isShowingOutdatedOnly ? "Mostrar todas as sessões" : "Ver sessões desatualizadas"}
              </Button>
            </div>
          }
          dismissible={!isShowingOutdatedOnly}
          onDismiss={() => setDismissedOutdated(true)}
        />
      )}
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
          } de formulário×projeto restrito${unassignedCount === 1 ? "" : "s"} ao período da sessão ainda não ${
            unassignedCount === 1 ? "foi designado" : "foram designados"
          } a nenhuma sessão. Como o modo de sessões deste evento é "designada", o evento não pode ser publicado até designar (vínculos sem restrição de período não precisam de sessão).`}
          dismissible
          onDismiss={() => setDismissedUnassigned(true)}
        />
      )}
    </div>
  );
};

export default SessionsAlertBanners;
