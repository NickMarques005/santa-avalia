import React, { useRef, useState } from "react";
import { TbClipboardCheck } from "react-icons/tb";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import LiveHeaderChip, { type LiveHeaderChipSize } from "../LiveHeaderChip/LiveHeaderChip";
import LiveHeaderProgressPopover from "./LiveHeaderProgressPopover";

interface LiveHeaderProgressChipProps {
  event: EventLiveData;
  size?: LiveHeaderChipSize;
}

const percent = (part: number, total: number) => (total > 0 ? Math.min(100, Math.round((part / total) * 100)) : 0);

// Avaliações concluídas / previstas no evento inteiro, com a barra de
// progresso na base. No tamanho "sm" (mobile) mostra só o percentual. O clique
// abre o detalhamento (projetos, avaliações, o que falta pra terminar).
const LiveHeaderProgressChip: React.FC<LiveHeaderProgressChipProps> = ({ event, size = "md" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const { completedCount, totalScheduledEvaluations } = event.dashboard;
  const completedPercent = percent(completedCount, totalScheduledEvaluations);

  return (
    <>
      <LiveHeaderChip
        ref={triggerRef}
        size={size}
        isActive={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        icon={<TbClipboardCheck size={17} />}
        value={size === "sm" ? `${completedPercent}%` : `${completedCount}/${totalScheduledEvaluations}`}
        label={`avaliações · ${completedPercent}%`}
        progress={completedPercent}
        aria-label={`Progresso do evento: ${completedCount} de ${totalScheduledEvaluations} avaliações concluídas`}
      />

      <LiveHeaderProgressPopover
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        triggerRef={triggerRef}
        event={event}
      />
    </>
  );
};

export default LiveHeaderProgressChip;
