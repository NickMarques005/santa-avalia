import React, { type RefObject } from "react";
import clsx from "clsx";
import { LuHourglass, LuPause, LuPlay, LuRotateCcw, LuTimer, LuUser, LuX } from "react-icons/lu";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import Button from "@/shared/components/controls/toggle/button/Button";
import ResourceStatusBadge from "@/shared/components/primitives/badge/ResourceStatusBadge";
import type { ResourceStatusTone } from "@/shared/constants/component/resource-status-tone.config";
import { formatHourFromISOString } from "@/shared/utils/date/formatDate";
import type { PresentationTimerAction } from "@/features/presentations/services/presentation.api";
import { formatTimerMs, type usePresentationTimerClock } from "@/features/presentations/hooks/usePresentationTimerClock";
import type { PresentationProjectTimer } from "@/features/presentations/types/presentation.types";
// Mesmo painel do popover de status da avaliação do evento (cabeçalho, seções, dígitos e barra).
import base from "@/features/evaluations/components/_shared/EvaluationStatusPopover/EvaluationStatusPopover.module.scss";
import styles from "./PresentationTimerPopover.module.scss";

interface PresentationTimerPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLElement | null>;
  projectName: string;
  timer: PresentationProjectTimer | null | undefined;
  clock: ReturnType<typeof usePresentationTimerClock>;
  durationMinutes: number;
  canControl: boolean;
  canReset: boolean;
  startBlockedReason: string | null;
  isPending: boolean;
  onAction: (action: PresentationTimerAction) => void;
  footer?: React.ReactNode;
}

const STATE_BADGE: Record<string, { label: string; tone: ResourceStatusTone }> = {
  idle: { label: "Parado", tone: "neutral" },
  running: { label: "Correndo", tone: "danger" },
  paused: { label: "Pausado", tone: "warning" },
  expired: { label: "Tempo esgotado", tone: "danger" },
};

const PresentationTimerPopover: React.FC<PresentationTimerPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  projectName,
  timer,
  clock,
  durationMinutes,
  canControl,
  canReset,
  startBlockedReason,
  isPending,
  onAction,
  footer,
}) => {
  const badge = STATE_BADGE[clock.isExpired && clock.state !== "idle" ? "expired" : clock.state];
  const remaining = formatTimerMs(Math.max(0, clock.remainingMs)).split(":");
  const isRunning = clock.state === "running";

  return (
    <BasePopover isOpen={isOpen} onClose={onClose} triggerRef={triggerRef} placement="bottom-end" maxWidth={380} className={base.panel}>
      <div className={base.header}>
        <div className={base.headerTop}>
          <span className={base.iconWrap} aria-hidden="true">
            <LuTimer className={base.iconWrapIcon} />
          </span>
          <IconToggleButton icon={LuX} ariaLabel="Fechar" onClick={onClose} variant="ghost" scheme="neutral" size="xs" radius="circle" />
        </div>
        <div className={base.headerContent}>
          <h3 className={base.headerTitle}>{projectName}</h3>
          <div className={base.headerTitleInfo}>
            <div className={base.headerBadges}>
              <ResourceStatusBadge label={badge.label} tone={badge.tone} size="md" />
              <ResourceStatusBadge label={`${durationMinutes} min por projeto`} tone="info" size="md" />
            </div>
          </div>
        </div>
      </div>

      <div className={base.body}>
        <section
          className={clsx(
            base.timerSection,
            clock.isCritical && base.timerSectionCritical,
            clock.isExpired && clock.state !== "idle" && base.timerSectionExpired,
          )}
        >
          <div className={base.timerSectionHeader}>
            <span className={base.sectionLabel}>
              <LuHourglass size={13} />
              {clock.isExpired && clock.state !== "idle" ? "Passou do tempo" : "Tempo restante"}
            </span>
            <span className={base.timerDeadline}>Decorrido {formatTimerMs(clock.elapsedMs)}</span>
          </div>

          {clock.isExpired && clock.state !== "idle" ? (
            <div className={base.timerDigits}>
              <div className={base.timerSegment}>
                <span className={base.timerSegmentValue}>{clock.valueLabel}</span>
                <span className={base.timerSegmentLabel}>além do tempo</span>
              </div>
            </div>
          ) : (
            <div className={base.timerDigits}>
              {remaining.map((part, index) => (
                <React.Fragment key={index}>
                  {index > 0 && <span className={base.timerColon}>:</span>}
                  <div className={base.timerSegment}>
                    <span className={base.timerSegmentValue}>{part}</span>
                    <span className={base.timerSegmentLabel}>{["horas", "min", "seg"].slice(-remaining.length)[index]}</span>
                  </div>
                </React.Fragment>
              ))}
            </div>
          )}

          <div className={base.progressTrack}>
            <div className={base.progressFill} style={{ width: `${clock.progressPct}%` }} />
          </div>
          {clock.isExpired && clock.state !== "idle" && (
            <span className={base.emptyText}>O tempo acabou — a avaliação continua aberta normalmente.</span>
          )}
        </section>

        {timer?.updatedBy && (
          <section className={base.section}>
            <span className={base.sectionLabel}>
              <LuUser size={13} /> Última ação
            </span>
            <span className={base.emptyText}>
              {timer.updatedBy}
              {timer.updatedAt && ` às ${formatHourFromISOString(timer.updatedAt)}`}
            </span>
          </section>
        )}

        {canControl && (
          <div className={styles.controls}>
            <Button
              size="sm"
              leftIcon={isRunning ? LuPause : LuPlay}
              scheme={isRunning ? "neutral" : "primary"}
              variant={isRunning ? "outline" : "filled"}
              loading={isPending}
              disabled={!isRunning && !!startBlockedReason}
              onClick={() => onAction(isRunning ? "pause" : "start")}
            >
              {isRunning ? "Pausar" : clock.state === "paused" ? "Retomar" : "Iniciar"}
            </Button>
            {canReset && clock.state !== "idle" && (
              <Button size="sm" variant="ghost" scheme="neutral" leftIcon={LuRotateCcw} disabled={isPending} onClick={() => onAction("reset")}>
                Zerar
              </Button>
            )}
          </div>
        )}
        {!isRunning && startBlockedReason && <span className={base.emptyText}>{startBlockedReason}</span>}
      </div>

      {footer && <div className={base.footer}>{footer}</div>}
    </BasePopover>
  );
};

export default PresentationTimerPopover;
