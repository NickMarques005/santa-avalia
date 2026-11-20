import React, { type RefObject } from "react";
import clsx from "clsx";
import { LuHourglass, LuPause, LuPlay, LuRotateCcw, LuTimer, LuUser, LuX } from "react-icons/lu";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import Button from "@/shared/components/controls/toggle/button/Button";
import ResourceStatusBadge from "@/shared/components/primitives/badge/ResourceStatusBadge";
import type { ResourceStatusTone } from "@/shared/constants/component/resource-status-tone.config";
import { formatHourFromISOString } from "@/shared/utils/date/formatDate";
import { formatTimerMs, type useEvaluationTimerClock } from "@/features/evaluations/hooks/useEvaluationTimerClock";
import type { EvaluationTimer, EvaluationTimerAction } from "@/features/evaluations/types/evaluationTimer.types";
// Mesmo painel do popover de status da avaliação do evento (cabeçalho, seções, dígitos e barra).
import base from "@/features/evaluations/components/_shared/EvaluationStatusPopover/EvaluationStatusPopover.module.scss";
import styles from "./EvaluationStopwatchPopover.module.scss";

interface EvaluationStopwatchPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLElement | null>;
  projectName: string;
  timer: EvaluationTimer | null | undefined;
  clock: ReturnType<typeof useEvaluationTimerClock>;
  durationMinutes: number;
  durationUnit: string;
  canControl: boolean;
  canReset: boolean;
  /** A avaliação foi enviada (ou fechada): o cronômetro parou de vez, sem controles. */
  finished?: boolean;
  startBlockedReason: string | null;
  isPending: boolean;
  onAction: (action: EvaluationTimerAction) => void;
  footer?: React.ReactNode;
}

const STATE_BADGE: Record<string, { label: string; tone: ResourceStatusTone }> = {
  idle: { label: "Parado", tone: "neutral" },
  running: { label: "Correndo", tone: "danger" },
  paused: { label: "Pausado", tone: "warning" },
  expired: { label: "Tempo esgotado", tone: "danger" },
  finished: { label: "Encerrado", tone: "success" },
};

const EvaluationStopwatchPopover: React.FC<EvaluationStopwatchPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  projectName,
  timer,
  clock,
  durationMinutes,
  durationUnit,
  canControl,
  canReset,
  finished = false,
  startBlockedReason,
  isPending,
  onAction,
  footer,
}) => {
  const isOver = !finished && clock.isExpired && clock.state !== "idle";
  const badge = STATE_BADGE[finished ? "finished" : isOver ? "expired" : clock.state];
  // Encerrado mostra o tempo USADO; aberto, o que falta.
  const digits = formatTimerMs(finished ? clock.elapsedMs : Math.max(0, clock.remainingMs)).split(":");
  const isRunning = clock.state === "running";
  const overBy = clock.elapsedMs - clock.durationMs;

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
              <ResourceStatusBadge label={`${durationMinutes} min ${durationUnit}`} tone="info" size="md" />
            </div>
          </div>
        </div>
      </div>

      <div className={base.body}>
        <section
          className={clsx(
            base.timerSection,
            !finished && clock.isCritical && base.timerSectionCritical,
            isOver && base.timerSectionExpired,
            finished && styles.timerSectionFinished,
          )}
        >
          <div className={base.timerSectionHeader}>
            <span className={base.sectionLabel}>
              <LuHourglass size={13} />
              {finished ? "Tempo usado" : isOver ? "Passou do tempo" : "Tempo restante"}
            </span>
            <span className={base.timerDeadline}>
              {finished ? `de ${durationMinutes} min` : `Decorrido ${formatTimerMs(clock.elapsedMs)}`}
            </span>
          </div>

          {isOver ? (
            <div className={base.timerDigits}>
              <div className={base.timerSegment}>
                <span className={base.timerSegmentValue}>{clock.valueLabel}</span>
                <span className={base.timerSegmentLabel}>além do tempo</span>
              </div>
            </div>
          ) : (
            <div className={base.timerDigits}>
              {digits.map((part, index) => (
                <React.Fragment key={index}>
                  {index > 0 && <span className={base.timerColon}>:</span>}
                  <div className={base.timerSegment}>
                    <span className={base.timerSegmentValue}>{part}</span>
                    <span className={base.timerSegmentLabel}>{["horas", "min", "seg"].slice(-digits.length)[index]}</span>
                  </div>
                </React.Fragment>
              ))}
            </div>
          )}

          <div className={base.progressTrack}>
            <div className={clsx(base.progressFill, finished && styles.progressFillFinished)} style={{ width: `${clock.progressPct}%` }} />
          </div>
          {isOver && <span className={base.emptyText}>O tempo acabou — a avaliação continua aberta normalmente.</span>}
          {finished && (
            <span className={base.emptyText}>
              O cronômetro foi encerrado
              {overBy > 0 ? ` (passou ${formatTimerMs(overBy)} do tempo).` : "."}
            </span>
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

        {canControl && !finished && (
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
        {!finished && !isRunning && startBlockedReason && <span className={base.emptyText}>{startBlockedReason}</span>}
      </div>

      {footer && <div className={base.footer}>{footer}</div>}
    </BasePopover>
  );
};

export default EvaluationStopwatchPopover;
