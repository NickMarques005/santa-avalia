import React, { useRef, useState } from "react";
import { TbCircleCheck, TbHourglassHigh } from "react-icons/tb";
import { getCountdownUrgency } from "@/features/events/subfeatures/live/helpers/countdownUrgency";
import { formatLiveCompactCountdown } from "@/features/events/subfeatures/live/helpers/formatLiveClock";
import LiveHeaderChip, { type LiveHeaderChipSize } from "../LiveHeaderChip/LiveHeaderChip";
import LiveHeaderCountdownPopover from "./LiveHeaderCountdownPopover";
import type { LiveHeaderMetrics } from "../../types";

interface LiveHeaderCountdownChipProps {
  metrics: Pick<LiveHeaderMetrics, "mode" | "countdown" | "progress">;
  startsAt?: string | null;
  endsAt?: string | null;
  size?: LiveHeaderChipSize;
}

// Tempo restante em formato compacto ("2h 14m") com barra de tempo decorrido
// na base; muda de cor perto do fim (< 1h alerta, < 10min crítico). O clique
// abre o detalhe (relógio completo, início/término, tempo decorrido).
const LiveHeaderCountdownChip: React.FC<LiveHeaderCountdownChipProps> = ({
  metrics,
  startsAt,
  endsAt,
  size = "md",
}) => {
  const { mode, countdown, progress } = metrics;
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  if (!countdown || mode === "none") return null;

  const isFinished = mode === "finished" || countdown.isFinished;
  const isUntilEnd = mode === "untilEnd";
  const urgency = getCountdownUrgency(mode, countdown.totalMs);
  const elapsedPercent = Math.round(Math.min(1, Math.max(0, progress)) * 100);

  const value = isFinished ? "Encerrado" : formatLiveCompactCountdown(countdown);
  const label = isFinished ? undefined : isUntilEnd ? "restantes" : "para iniciar";

  return (
    <>
      <LiveHeaderChip
        ref={triggerRef}
        size={size}
        tone={urgency === "normal" ? "neutral" : urgency}
        isActive={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        icon={isFinished ? <TbCircleCheck size={17} /> : <TbHourglassHigh size={17} />}
        value={value}
        label={label}
        progress={isUntilEnd && !isFinished ? elapsedPercent : null}
        aria-label={isFinished ? "Evento encerrado" : `Tempo ${isUntilEnd ? "restante" : "para iniciar"}: ${value}`}
      />

      <LiveHeaderCountdownPopover
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        triggerRef={triggerRef}
        metrics={metrics}
        startsAt={startsAt}
        endsAt={endsAt}
      />
    </>
  );
};

export default LiveHeaderCountdownChip;
