import React, { useRef, useState } from "react";
import clsx from "clsx";
import { LuPause, LuPlay, LuTimer } from "react-icons/lu";
import IconWrapper from "@/shared/components/primitives/icon/IconWrapper";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useControlPresentationTimer, type PresentationTimerAction } from "@/features/presentations/services/presentation.api";
import { usePresentationTimerClock } from "@/features/presentations/hooks/usePresentationTimerClock";
import type { PresentationProjectTimer } from "@/features/presentations/types/presentation.types";
import PresentationTimerPopover from "./PresentationTimerPopover";
import styles from "./PresentationTimerBadge.module.scss";

export interface PresentationTimerBadgeProps {
  presentationId: string;
  project: { id: string; name: string; timer?: PresentationProjectTimer | null };
  durationMinutes: number;
  /** Iniciar/pausar/retomar: participante (quem avalia) ou gestão. */
  canControl: boolean;
  /** Zerar: só gestão. */
  canReset: boolean;
  /** Motivo de não poder iniciar agora (ex.: não é a vez do projeto no modo "um por vez"); null = pode. */
  startBlockedReason?: string | null;
  /** Modo reduzido (sem legenda). */
  compact?: boolean;
  /** Link do rodapé do popover (ex.: voltar à apresentação). */
  footer?: React.ReactNode;
}

const STATE_LABEL = { idle: "Pronto para iniciar", running: "Tempo restante", paused: "Pausado" } as const;

/**
 * Cronômetro de um projeto da apresentação — mesmo visual da pílula de tempo da avaliação do evento, com o
 * cronômetro clicável (inicia/pausa) e o restante da pílula abrindo o popover com o detalhe e os controles.
 */
const PresentationTimerBadge: React.FC<PresentationTimerBadgeProps> = ({
  presentationId,
  project,
  durationMinutes,
  canControl,
  canReset,
  startBlockedReason = null,
  compact = false,
  footer,
}) => {
  const clock = usePresentationTimerClock(project.timer, durationMinutes);
  const control = useControlPresentationTimer();
  const { error } = useRequestToast();
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null);

  const run = async (action: PresentationTimerAction) => {
    try {
      await control.mutateAsync({ presentationId, projectId: project.id, action });
    } catch (e) {
      error(e instanceof Error && e.message ? e.message : "Não foi possível atualizar o cronômetro.");
    }
  };

  const isRunning = clock.state === "running";
  const toggleDisabled = !canControl || control.isPending || (!isRunning && !!startBlockedReason);
  const toggleLabel = isRunning ? "Pausar cronômetro" : clock.state === "paused" ? "Retomar cronômetro" : "Iniciar cronômetro";
  const label = clock.isExpired ? "Tempo esgotado" : clock.isCritical ? "Tempo esgotando" : STATE_LABEL[clock.state];

  return (
    <>
      <div
        ref={triggerRef}
        className={clsx(
          styles.timerPill,
          compact && styles.timerPillCompact,
          styles[`state_${clock.state}`],
          clock.isCritical && styles.timerPillCritical,
          clock.isExpired && clock.state !== "idle" && styles.timerPillExpired,
        )}
        role="timer"
        aria-live="polite"
      >
        <button
          type="button"
          className={styles.stopwatch}
          onClick={() => void run(isRunning ? "pause" : "start")}
          disabled={toggleDisabled}
          aria-label={toggleLabel}
          title={!isRunning && startBlockedReason ? startBlockedReason : toggleLabel}
        >
          {/* Ilustração do cronômetro entra aqui quando chegar; por ora, o ícone. */}
          <IconWrapper
            icon={LuTimer}
            size={compact ? 16 : 18}
            color="#fff"
            className={styles.stopwatchIcon}
            badge={<span className={styles.stopwatchBadge}>{isRunning ? <LuPause size={8} /> : <LuPlay size={8} />}</span>}
          />
        </button>

        <button
          type="button"
          className={styles.textStack}
          onClick={() => setIsPopoverOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={isPopoverOpen}
          title={compact ? `${label}: ${clock.valueLabel}` : undefined}
        >
          {!compact && <span className={styles.label}>{label}</span>}
          <span className={styles.value}>{clock.valueLabel}</span>
        </button>
      </div>

      <PresentationTimerPopover
        isOpen={isPopoverOpen}
        onClose={() => setIsPopoverOpen(false)}
        triggerRef={triggerRef}
        projectName={project.name}
        timer={project.timer}
        clock={clock}
        durationMinutes={durationMinutes}
        canControl={canControl}
        canReset={canReset}
        startBlockedReason={startBlockedReason}
        isPending={control.isPending}
        onAction={(action) => void run(action)}
        footer={footer}
      />
    </>
  );
};

export default PresentationTimerBadge;
