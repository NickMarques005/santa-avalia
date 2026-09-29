import React from "react";
import styles from "./EditEventInfoToolbar.module.scss";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import EventStatusBadge from "@/shared/components/primitives/badge/EventStatusBadge";
import Button from "@/shared/components/controls/toggle/button/Button/Button";
import { LuPencil, LuExternalLink, LuCheck } from "react-icons/lu";
import { MdLink, MdAccessTime } from "react-icons/md";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import { AcademicEvent } from "@/features/events/types/event.types";
import { EventStatus } from "@/features/events/types/event.structure.types";
import { useEditEventInfo } from "@/features/events/contexts/edit/EditEventInfoContext";
import { useCopyEventLink } from "@/features/events/hooks/useCopyEventLink";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import EventPermissionGate from "@/features/events/components/EventPermissionGate";
import { useCollaborationPageView } from "@/shared/hooks/collaboration/useCollaborationPageView";
import CollaboratorStack from "@/shared/components/collaboration/CollaboratorStack";

interface EditEventInfoToolbarProps {
  currentEvent: AcademicEvent;
  showEditButton: boolean;
}

const EditEventInfoToolbar: React.FC<EditEventInfoToolbarProps> = ({
  currentEvent,
  showEditButton,
}) => {
  const { open: openEditInfoPanel } = useEditEventInfo();
  const { copied, copyEventLink } = useCopyEventLink();
  // Presença de página (nível 1) do domínio "info" — inclui tanto quem só
  // está vendo esta aba quanto quem tem o painel de edição aberto (mesmo
  // domínio, ver InfoEditingPresenceProvider). Como esta página não tem
  // edição inline de campo, usamos verb="nesta página" em vez do default
  // "editando" pra não superestimar quem só está visualizando.
  const { otherActiveActors, isSelfActive } = useCollaborationPageView(
    currentEvent.id,
    "info",
  );
  const eventImageUrl = currentEvent.image?.url ?? null;
  const isPublished = !!currentEvent.isPublished;
  const statusKey = (currentEvent.status ??
    (isPublished ? "upcoming" : "draft")) as EventStatus;
  const slug = currentEvent.slug ? `/${currentEvent.slug}` : null;
  const updatedAt = currentEvent.updatedAt
    ? `Atualizado ${formatDateCompactLabel(currentEvent.updatedAt)}`
    : null;

  const hasBadges = !isPublished || statusKey === "draft";

  const handleCopyLink = () => {
    if (!currentEvent.id) return;
    void copyEventLink(currentEvent.id);
  };

  return (
    <CustomWrapper variant="outlined" className={styles.wrapper}>
      {/* Fora do fluxo de propósito (ver .presenceFloating) — não deve
          empurrar infoRow quando alguém entra/sai da página. */}
      <CollaboratorStack
        otherActors={otherActiveActors}
        isSelfActive={isSelfActive}
        verb="nesta página"
        className={styles.presenceFloating}
      />

      <div className={styles.infoRow}>
        <div className={styles.imageWrap}>
          {eventImageUrl ? (
            <img
              src={eventImageUrl}
              alt={currentEvent.name}
              className={styles.eventImg}
            />
          ) : (
            <div className={styles.imgPlaceholder} aria-hidden="true" />
          )}
        </div>

        <div className={styles.infoBlock}>
          <h1 className={styles.eventName}>{currentEvent.name}</h1>

          {slug && (
            <button
              type="button"
              className={styles.slugRow}
              onClick={handleCopyLink}
              aria-label="Copiar link do evento"
              title="Copiar link do evento"
            >
              {copied ? (
                <LuCheck size={14} color="#16a34a" />
              ) : (
                <MdLink size={14} color="#c31432" />
              )}
              <span className={styles.slug}>{slug}</span>
            </button>
          )}

          {currentEvent.shortDescription && (
            <p className={styles.shortDesc}>{currentEvent.shortDescription}</p>
          )}

          {hasBadges && (
            <div className={styles.badgesRow}>
              {!isPublished && (
                <span className={styles.badge} data-variant="draft">
                  Rascunho
                </span>
              )}
              {!isPublished && (
                <span className={styles.badge} data-variant="unpublished">
                  Não publicado
                </span>
              )}
            </div>
          )}

          {updatedAt && (
            <span className={styles.updatedAt}>
              <MdAccessTime size={13} />
              {updatedAt}
            </span>
          )}

          <div className={styles.actionsRow}>
            <div className={styles.actionsLeft}>
              {showEditButton && !currentEvent.isArchived && (
                <EventPermissionGate
                  require="canEditEvent"
                  fallback={
                    <InfoMessage
                      variant="warning"
                      compact
                      description="Você não tem permissão para editar as informações deste evento."
                    />
                  }
                >
                  <Button
                    leftIcon={LuPencil}
                    variant="filled"
                    scheme="primary"
                    size="sm"
                    onClick={openEditInfoPanel}
                  >
                    Editar informações
                  </Button>
                </EventPermissionGate>
              )}
            </div>
            <div className={styles.actionsRight}>
              <Button
                leftIcon={LuExternalLink}
                variant="outline"
                scheme="neutral"
                size="sm"
              >
                Pré-visualizar
              </Button>
            </div>
          </div>
        </div>
      </div>
      <EventStatusBadge
        status={statusKey}
        isPublished={isPublished}
        isArchived={currentEvent.isArchived}
      />
    </CustomWrapper>
  );
};

export default EditEventInfoToolbar;
