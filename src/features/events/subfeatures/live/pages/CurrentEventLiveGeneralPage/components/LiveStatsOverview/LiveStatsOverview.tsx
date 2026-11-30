import React from "react";
import { TbCalendarEvent, TbClipboardCheck, TbFolderOpen, TbUsers } from "react-icons/tb";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import CircularProgressChart from "@/shared/components/display/chart/CircularProgressChart";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar";
import { useLiveEventPresence, useLiveEventSessionsProgress } from "@/features/events/subfeatures/live/hooks";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import LiveStatCard from "../LiveStatCard/LiveStatCard";
import LiveStatCardGrid from "../LiveStatCard/LiveStatCardGrid";
import { summarizeLiveWork } from "@/features/events/subfeatures/live/helpers/summarizeLiveWork";
import styles from "./LiveStatsOverview.module.scss";

interface LiveStatsOverviewProps {
  event: EventLiveData;
}

const percent = (part: number, total: number) => (total > 0 ? Math.round((part / total) * 100) : 0);

const LiveStatsOverview: React.FC<LiveStatsOverviewProps> = ({ event }) => {
  const { onlineCount, onlineMembers } = useLiveEventPresence(event);
  const sessions = useLiveEventSessionsProgress(event);

  const { totalScheduledEvaluations, evaluatedProjectCount } = event.dashboard;
  const { resolvedCount, resolvedWithoutGrade } = summarizeLiveWork(event.dashboard);
  const evaluationsPercent = percent(resolvedCount, totalScheduledEvaluations);
  const projectsPercent = percent(evaluatedProjectCount, event.projectCount);

  return (
    <LiveStatCardGrid>
      <LiveStatCard
        icon={TbClipboardCheck}
        tone="teal"
        label="Avaliações finalizadas"
        value={
          <>
            {resolvedCount}
            <span className={styles.valueMuted}>/{totalScheduledEvaluations}</span>
          </>
        }
        aside={
          <CircularProgressChart value={evaluationsPercent} size={68} thickness={8} color="#0f766e" trackColor="#ccfbf1">
            <span className={styles.donutLabel}>{evaluationsPercent}%</span>
          </CircularProgressChart>
        }
        footer={
          resolvedWithoutGrade > 0
            ? `${evaluationsPercent}% do total · ${resolvedWithoutGrade} sem nota`
            : `${evaluationsPercent}% do total de avaliações`
        }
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
              scheme="light"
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
        icon={TbCalendarEvent}
        tone="mint"
        label="Sessões do evento"
        value={
          <>
            {sessions.completed}
            <span className={styles.valueMuted}>/{sessions.total}</span>
          </>
        }
        footer={
          sessions.total > 0 ? (
            <div className={styles.footerStack}>
              <div className={styles.barRow}>
                <GenericProgressBar progress={sessions.percent} height={7} color="#059669" animated />
                <span className={styles.barPercent}>{sessions.percent}%</span>
              </div>
              <span>
                {sessions.completed} {sessions.completed === 1 ? "concluída" : "concluídas"} ·{" "}
                {sessions.remaining} {sessions.remaining === 1 ? "restante" : "restantes"}
              </span>
            </div>
          ) : (
            "Nenhuma sessão programada"
          )
        }
      />
    </LiveStatCardGrid>
  );
};

export default LiveStatsOverview;
