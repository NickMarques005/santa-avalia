import React from "react";
import { LuCheck, LuListChecks } from "react-icons/lu";
import { FiCircle } from "react-icons/fi";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import styles from "./EventSetupPopover.module.scss";
import { EventSetupPopoverProps } from "./types";

const EventSetupPopover: React.FC<EventSetupPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  eventId,
  eventName,
  imageUrl,
  percent,
  checks,
  warnings = [],
  canPublish,
  isPublished,
  isLoading,
}) => {
  const ready = isPublished || canPublish;

  return (
    <BasePopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      placement="bottom-start"
      maxWidth={340}
      maxHeight={440}
      className={styles.popover}
    >
      <div
        className={styles.header}
        style={imageUrl ? { backgroundImage: `url(${imageUrl})` } : undefined}
      >
        <div className={styles.headerOverlay} />
        <div className={styles.headerContent}>
          <h2 className={styles.headerTitle}>Setup do evento</h2>
          <span className={styles.headerPercent}>{isPublished ? 100 : percent}%</span>
        </div>
      </div>

      <div className={styles.body}>
        {isLoading ? (
          <div className={styles.loading}>
            <BaseLoader size={20} color="#999" />
          </div>
        ) : isPublished ? (
          <p className={styles.publishedNote}>
            Este evento já está publicado. Os requisitos abaixo não são mais
            verificados.
          </p>
        ) : checks.length === 0 ? (
          <p className={styles.emptyNote}>
            Ainda não há requisitos para checar — comece criando os projetos
            do evento.
          </p>
        ) : (
          <ul className={styles.checklist}>
            {checks.map((check) => (
              <li key={check.key} className={styles.checkRow}>
                <span
                  className={styles.checkIcon}
                  data-satisfied={check.satisfied}
                  aria-hidden
                >
                  {check.satisfied ? <LuCheck size={13} /> : <FiCircle size={13} />}
                </span>
                <div className={styles.checkTextCol}>
                  <span className={styles.checkLabel}>{check.label}</span>
                  {!check.satisfied && check.detail && (
                    <span className={styles.checkDetail}>{check.detail}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}

        {!isLoading && !isPublished && warnings.length > 0 && (
          <div className={styles.warnings}>
            <span className={styles.warningsTitle}>Recomendações</span>
            <ul className={styles.warningsList}>
              {warnings.map((warning) => (
                <li key={warning.code} className={styles.warningItem}>
                  {warning.message}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className={styles.footer}>
        <span className={styles.statusBadge} data-ready={ready}>
          {ready ? "Pronto para publicar" : "Incompleto"}
        </span>
        <ButtonLink
          to={CompleteCurrentEventEditPaths.TASKS.replace(":id", eventId)}
          variant="outline"
          scheme="neutral"
          size="sm"
          leftIcon={LuListChecks}
          aria-label={`Ver tarefas de ${eventName ?? "evento"}`}
        >
          Ver tarefas do evento
        </ButtonLink>
      </div>
    </BasePopover>
  );
};

export default EventSetupPopover;
