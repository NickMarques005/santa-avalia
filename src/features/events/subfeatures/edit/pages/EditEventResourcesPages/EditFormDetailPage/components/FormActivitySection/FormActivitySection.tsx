import React, { useMemo } from "react";
import { LuActivity, LuArrowRight } from "react-icons/lu";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import BaseList from "@/shared/components/display/list/BaseList";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { DETAIL_PAGE_ACTIVITY_MAX_VISIBLE } from "@/features/events/constants/resourceActivityVisibility.constants";
import { buildActivitiesLinkProps } from "@/features/events/helpers/buildActivitiesLinkProps.helper";
import { FormActivityLogEntry } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import FormActivityItem from "../FormActivityItem";
import styles from "./FormActivitySection.module.scss";

interface FormActivitySectionProps {
  activity?: FormActivityLogEntry[];
  // atividade já vem embutida na mesma query do formulário (não é uma busca
  // separada) — só existe pra distinguir "carregando o formulário" de
  // "carregou e a lista de atividade veio vazia" quando a página ainda não
  // resolveu. Mesmo padrão de ProjectActivitySection/DisciplineActivitySection.
  initialLoading?: boolean;
  eventId?: string | null;
}

const FormActivitySection: React.FC<FormActivitySectionProps> = ({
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
        renderItem={(entry) => <FormActivityItem entry={entry} />}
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

export default FormActivitySection;
