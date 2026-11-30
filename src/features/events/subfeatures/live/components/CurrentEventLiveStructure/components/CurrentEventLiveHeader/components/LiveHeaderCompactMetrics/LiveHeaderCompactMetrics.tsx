import React from "react";
import clsx from "clsx";
import { useLiveEventPresence } from "@/features/events/subfeatures/live/hooks";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import { getScheduledEndAt } from "@/features/events/helpers/getScheduledEndAt.helper";
import type { LiveHeaderMetrics } from "../../types";
import type { LiveHeaderChipSize } from "../LiveHeaderChip/LiveHeaderChip";
import LiveHeaderOnlineChip from "../LiveHeaderOnlineChip/LiveHeaderOnlineChip";
import LiveHeaderCountdownChip from "../LiveHeaderCountdownChip/LiveHeaderCountdownChip";
import LiveHeaderSessionIcon from "../LiveHeaderSessionIcon/LiveHeaderSessionIcon";
import LiveHeaderProgressChip from "../LiveHeaderProgressChip/LiveHeaderProgressChip";
import styles from "./LiveHeaderCompactMetrics.module.scss";

interface LiveHeaderCompactMetricsProps {
  event: EventLiveData;
  metrics: LiveHeaderMetrics;
  isLive: boolean;
  size?: LiveHeaderChipSize;
  className?: string;
}

// As 4 métricas essenciais do evento ao vivo em formato compacto — online
// agora, tempo restante, sessão (só ícone) e progresso das avaliações. É a
// versão "recolhida" do header desktop e o corpo do header mobile; cada chip
// abre o próprio popover de detalhes.
const LiveHeaderCompactMetrics: React.FC<LiveHeaderCompactMetricsProps> = ({
  event,
  metrics,
  isLive,
  size = "md",
  className,
}) => {
  const { onlineCount, onlineMembers, isSocialEnabled } = useLiveEventPresence(event);

  return (
    <div className={clsx(styles.row, styles[`size-${size}`], className)}>
      {isSocialEnabled && <LiveHeaderOnlineChip members={onlineMembers} count={onlineCount} size={size} />}
      <LiveHeaderCountdownChip
        metrics={metrics}
        startsAt={event.effectiveStartAt}
        endsAt={getScheduledEndAt(event)}
        size={size}
      />
      {isLive && (
        <LiveHeaderSessionIcon
          eventId={event.id}
          session={metrics.currentSession}
          nextOccurrence={metrics.nextOccurrence}
          size={size}
        />
      )}
      <LiveHeaderProgressChip event={event} size={size} />
    </div>
  );
};

export default LiveHeaderCompactMetrics;
