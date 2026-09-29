import React from "react";
import styles from "./PostEventPersonalStatsSection.module.scss";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import PostEventStatCard from "./components/PostEventStatCard";
import { formatEffectiveDateRangeParts } from "@/shared/utils/date/formatDate";
import { TbFolderOpen, TbCircleCheck, TbClock } from "react-icons/tb";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import { FaRegUser } from "react-icons/fa";

interface PostEventPersonalStatsSectionProps {
  event: EventLiveData;
  durationLabel: string | null;
}

// Mesmos 3 números que o painel de encerramento antigo já mostrava
// (userStats), agora em cards locais (PostEventStatCard) dentro de um
// PageSectionCard — alinha com PostEventResultsSection/PostEventReportsSection,
// que já usam esse wrapper com título+descrição.
const PostEventPersonalStatsSection: React.FC<PostEventPersonalStatsSectionProps> = ({
  event,
  durationLabel,
}) => {
  const { projectsEvaluatedByUser, evaluationsCompletedByUser } = event.userStats;
  const rangeParts = formatEffectiveDateRangeParts(event.effectiveStartAt, event.effectiveEndAt);
  const rangeDescription = rangeParts
    ? rangeParts.sameDay
      ? rangeParts.start
      : `${rangeParts.start} → ${rangeParts.end}`
    : undefined;

  return (
    <PageSectionCard
      title="Seu desempenho"
      description="Resumo da sua participação neste evento."
      icon={FaRegUser}
      hasDivider={false}
      variant="plain"
    >
      <div className={styles.grid}>
        <PostEventStatCard
          icon={TbFolderOpen}
          label="Projetos avaliados por você"
          value={projectsEvaluatedByUser}
          valueUnit={`/ ${event.projectCount}`}
          description={`Você avaliou ${projectsEvaluatedByUser} de ${event.projectCount} projetos`}
        />
        <PostEventStatCard
          icon={TbCircleCheck}
          label="Avaliações concluídas"
          value={evaluationsCompletedByUser}
          valueUnit={`/ ${event.projectCount}`}
          description={`Você finalizou ${evaluationsCompletedByUser} de ${event.projectCount} avaliações`}
        />
        {durationLabel && (
          <PostEventStatCard
            icon={TbClock}
            label="Duração do evento"
            value={durationLabel}
            description={rangeDescription}
          />
        )}
      </div>
    </PageSectionCard>
  );
};

export default PostEventPersonalStatsSection;
