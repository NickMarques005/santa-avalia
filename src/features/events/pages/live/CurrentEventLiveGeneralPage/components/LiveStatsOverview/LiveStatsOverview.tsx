import React from "react";
import { TbClipboardCheck, TbClock, TbFolderOpen, TbUsers } from "react-icons/tb";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import CircularProgressChart from "@/shared/components/display/chart/CircularProgressChart";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar";
import useEventCountdown from "@/features/events/hooks/useEventCountdown";
import { useLiveEventPresence } from "@/features/events/hooks/live";
import { formatLiveClock } from "@/features/events/helpers/live/formatLiveClock";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import type { LiveSessionOverview } from "@/features/events/types/event.live.overview.types";
import LiveStatCard from "../LiveStatCard/LiveStatCard";
import LiveStatCardGrid from "../LiveStatCard/LiveStatCardGrid";
import styles from "./LiveStatsOverview.module.scss";

interface LiveStatsOverviewProps {
  event: EventLiveData;
  currentSession: LiveSessionOverview | null;
}

const percent = (part: number, total: number) => (total > 0 ? Math.round((part / total) * 100) : 0);

const LiveStatsOverview: React.FC<LiveStatsOverviewProps> = ({ event, currentSession }) => {
  const { onlineCount, onlineMembers } = useLiveEventPresence(event);
  const { countdown } = useEventCountdown(null, currentSession?.occurrence.endsAt ?? null);

  const { completedCount, totalScheduledEvaluations, evaluatedProjectCount } = event.dashboard;
  const evaluationsPercent = percent(completedCount, totalScheduledEvaluations);
  const projectsPercent = percent(evaluatedProjectCount, event.projectCount);

  return (
    <LiveStatCardGrid>
      <LiveStatCard
        icon={TbClipboardCheck}
        tone="teal"
        label="Avaliações concluídas"
        value={
          <>
            {completedCount}
            <span className={styles.valueMuted}>/{totalScheduledEvaluations}</span>
          </>
        }
        aside={
          <CircularProgressChart value={evaluationsPercent} size={68} thickness={8} color="#0f766e" trackColor="#ccfbf1">
            <span className={styles.donutLabel}>{evaluationsPercent}%</span>
          </CircularProgressChart>
        }
        footer={`${evaluationsPercent}% do total de avaliações`}
      />

      <LiveStatCard
        icon={TbFolderOpen}
        tone="blue"
        label="Projetos avaliados"
        value={
          <>
            {evaluatedProjectCount}
            <span className={styles.valueMuted}>/{event.projectCount}</span>
          </>
        }
        footer={
          <div className={styles.footerStack}>
            <div className={styles.barRow}>
              <GenericProgressBar progress={projectsPercent} height={7} color="#2563eb" animated />
              <span className={styles.barPercent}>{projectsPercent}%</span>
            </div>
            <span>
              {evaluatedProjectCount} {evaluatedProjectCount === 1 ? "projeto concluído" : "projetos concluídos"} de{" "}
              {event.projectCount}
            </span>
          </div>
        }
      />

      <LiveStatCard
        icon={TbUsers}
        tone="purple"
        label="Avaliadores ativos agora"
        value={onlineCount}
        footer={
          <div className={styles.footerStack}>
            <AvatarGroup
              members={onlineMembers.map((member) => ({ id: member.id, name: member.name, avatar: member.avatar }))}
              count={onlineCount}
              variant="light"
              size={30}
              maxVisible={5}
              hasLabel={false}
            />
            <span>
              {onlineCount} de {event.memberCount} membros online
            </span>
          </div>
        }
      />

      <LiveStatCard
        icon={TbClock}
        tone="mint"
        label="Tempo da sessão atual"
        value={formatLiveClock(currentSession ? countdown : undefined)}
        footer={
          <span className={styles.footerInline}>
            <TbClock size={15} aria-hidden="true" />
            {currentSession ? "Tempo restante da sessão" : "Nenhuma sessão em andamento"}
          </span>
        }
      />
    </LiveStatCardGrid>
  );
};

export default LiveStatsOverview;
