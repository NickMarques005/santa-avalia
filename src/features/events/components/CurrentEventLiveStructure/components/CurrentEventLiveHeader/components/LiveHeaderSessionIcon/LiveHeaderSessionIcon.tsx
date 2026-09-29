import React, { useRef, useState } from "react";
import { TbPresentation } from "react-icons/tb";
import type { Occurrence } from "@/shared/types/features/period/period.types";
import type { LiveSessionOverview } from "@/features/events/types/event.live.overview.types";
import LiveHeaderChip, { type LiveHeaderChipSize } from "../LiveHeaderChip/LiveHeaderChip";
import LiveHeaderSessionPopover from "../LiveHeaderSessionPopover/LiveHeaderSessionPopover";

interface LiveHeaderSessionIconProps {
  eventId: string;
  session: LiveSessionOverview | null;
  nextOccurrence: Occurrence | null;
  size?: LiveHeaderChipSize;
}

// Versão mínima da sessão atual: só o ícone, com uma bolinha no canto (verde
// pulsando = sessão em andamento, cinza = nenhuma). O clique abre o mesmo
// popover de detalhes do LiveHeaderSessionCard.
const LiveHeaderSessionIcon: React.FC<LiveHeaderSessionIconProps> = ({
  eventId,
  session,
  nextOccurrence,
  size = "md",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const title = session?.occurrence.meta?.title ?? "Sessão em andamento";

  return (
    <>
      <LiveHeaderChip
        ref={triggerRef}
        size={size}
        iconOnly
        isActive={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        icon={<TbPresentation size={18} />}
        dot={session ? "live" : "idle"}
        aria-label={session ? `Sessão atual: ${title}` : "Nenhuma sessão em andamento"}
      />

      <LiveHeaderSessionPopover
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        triggerRef={triggerRef}
        eventId={eventId}
        session={session}
        nextOccurrence={nextOccurrence}
      />
    </>
  );
};

export default LiveHeaderSessionIcon;
