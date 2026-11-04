import React, { memo, useRef } from "react";
import clsx from "clsx";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import type {
  CalendarPreviewMode,
  CalendarCardTarget,
  CalendarSession,
} from "../../types";
import {
  buildSessionAriaLabel,
  formatSessionTime,
  pluralize,
} from "../../helpers/calendarFormat";
import SessionStatusIcon from "../SessionStatusIcon/SessionStatusIcon";
import styles from "./SessionCalendarCard.module.scss";

interface SessionCalendarCardProps {
  session: CalendarSession;
  timezone: string;
  isActive: boolean;
  // true em telas estreitas: o toque/clique abre o conteudo (bottom sheet) em vez de navegar
  previewOnTap: boolean;
  onPreview: (
    target: CalendarCardTarget,
    anchor: HTMLElement,
    mode: CalendarPreviewMode,
  ) => void;
  onPreviewEnd: () => void;
  onOpen: (sessionId: string) => void;
}

// Card da sessao dentro da celula do dia. Memoizado: so re-renderiza quando a sessao (ou seu status) muda.
const SessionCalendarCard: React.FC<SessionCalendarCardProps> = ({
  session,
  timezone,
  isActive,
  previewOnTap,
  onPreview,
  onPreviewEnd,
  onOpen,
}) => {
  const pointerTypeRef = useRef("mouse");
  const target: CalendarCardTarget = { kind: "session", id: session.id };
  const projectsCount = session.projects.length;
  const projectsLabel =
    projectsCount === 0
      ? "Sem projetos"
      : pluralize(projectsCount, "projeto", "projetos");

  return (
    <div
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-expanded={isActive}
      aria-label={buildSessionAriaLabel(
        session.title,
        session.startsAt,
        session.endsAt,
        session.status,
        timezone,
      )}
      className={clsx(
        styles.card,
        styles[session.status],
        isActive && styles.active,
      )}
      onPointerDown={(event) => {
        pointerTypeRef.current = event.pointerType;
      }}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" && !previewOnTap)
          onPreview(target, event.currentTarget, "hover");
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") onPreviewEnd();
      }}
      onFocus={(event) => {
        if (!previewOnTap && event.currentTarget.matches(":focus-visible"))
          onPreview(target, event.currentTarget, "focus");
      }}
      onBlur={onPreviewEnd}
      onClick={(event) => {
        if (pointerTypeRef.current === "touch" || previewOnTap) {
          onPreview(target, event.currentTarget, "activate");
          return;
        }
        onOpen(session.id);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        onPreview(target, event.currentTarget, "activate");
      }}
    >
      <SessionStatusIcon status={session.status} className={styles.icon} />
      <div className={styles.body}>
        {session.status === "live" && (
          <span className={styles.livePill}>AO VIVO</span>
        )}
        <span className={styles.title}>{session.title}</span>
        <span className={styles.time}>
          {formatSessionTime(session.startsAt, timezone)}
          <span className={styles.timeEnd}>
            {" - "}
            {formatSessionTime(session.endsAt, timezone)}
          </span>
        </span>
      </div>
      <div className={styles.footer}>
        {session.evaluators.length > 0 ? (
          <AvatarGroup
            members={session.evaluators.map((evaluator) => ({
              id: evaluator.userId,
              name: evaluator.name,
              avatar: evaluator.avatarUrl,
            }))}
            variant="light"
            size={20}
            maxVisible={3}
            hasLabel={false}
          />
        ) : (
          <span />
        )}
        <span className={styles.projects}>
          <span className={styles.projectsFull}>{projectsLabel}</span>
          <span className={styles.projectsShort}>
            {projectsCount === 0 ? "Sem proj." : `${projectsCount} proj.`}
          </span>
        </span>
      </div>
    </div>
  );
};

export default memo(SessionCalendarCard);
