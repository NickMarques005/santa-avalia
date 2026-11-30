import React, { useMemo } from "react";
import { LuActivity, LuArrowRight } from "react-icons/lu";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import BaseList from "@/shared/components/display/list/BaseList";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { DETAIL_PAGE_ACTIVITY_MAX_VISIBLE } from "@/features/events/constants/resourceActivityVisibility.constants";
import { buildActivitiesLinkProps } from "@/features/events/helpers/buildActivitiesLinkProps.helper";
import { DisciplineActivityLogEntry } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";
import DisciplineActivityItem from "../DisciplineActivityItem";
import styles from "./DisciplineActivitySection.module.scss";

interface DisciplineActivitySectionProps {
  activity?: DisciplineActivityLogEntry[];
  initialLoading?: boolean;
  eventId?: string | null;
}

const DisciplineActivitySection: React.FC<DisciplineActivitySectionProps> = ({
  activity = [],
  initialLoading = false,
  eventId,
}) => {
  const visibleActivity = useMemo(
    () => activity.slice(0, DETAIL_PAGE_ACTIVITY_MAX_VISIBLE),
    [activity],
  );
  const activitiesLinkProps = buildActivitiesLinkProps(eventId);

  return (
    <ContentSection title="Atividade recente" groupIcon={LuActivity}>
      <BaseList
        items={visibleActivity}
        initialLoading={initialLoading}
        renderItem={(entry) => <DisciplineActivityItem entry={entry} />}
        listClassName={styles.list}
        emptyComponent={
          <EmptyStateFallback
            icon={<LuActivity aria-hidden="true" />}
            title="Nenhuma atividade registrada ainda"
          />
        }
      />
      {activity.length > 0 && (
        <ButtonLink
          {...activitiesLinkProps}
          variant="outline"
          scheme="primary"
          rightIcon={LuArrowRight}
          className={styles.viewAllLink}
        >
          Ver todas as atividades
        </ButtonLink>
      )}
    </ContentSection>
  );
};

export default DisciplineActivitySection;
