import React, { useMemo } from "react";
import { LuUserX, LuUserCheck } from "react-icons/lu";
import ResourceIssueListCard from "@/features/events/subfeatures/edit/components/EditEventResourcesStructure/components/ResourceIssueListCard/ResourceIssueListCard";
import { ResourceIssueItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import { useListEventDisciplines } from "@/features/disciplines/services/useListEventDisciplines.api";
import { buildDisciplineDetailPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import styles from "./DisciplineWithoutResponsibleSectionCard.module.scss";

const MAX_VISIBLE = 5;

interface DisciplineWithoutResponsibleSectionCardProps {
  eventId: string | null;
  // ativa o filtro "Sem responsável acadêmico" na tabela principal — ver
  // useEventDisciplineControls/academicResponsibleFilterControls.
  onViewAll?: () => void;
}

// Busca dedicada (não deriva da lista geral de disciplinas do evento): com
// mais de 200 disciplinas, nem todas as "sem responsável" apareceriam na
// busca com teto do backend usada pelas stats/coverage — aqui o backend
// filtra e limita direto.
const DisciplineWithoutResponsibleSectionCard: React.FC<
  DisciplineWithoutResponsibleSectionCardProps
> = ({ eventId, onViewAll }) => {
  const query = useListEventDisciplines({
    eventId,
    limit: MAX_VISIBLE,
    academicResponsible: "missing",
  });
  const withoutResponsible = query.data?.data ?? [];
  const total = query.data?.total ?? 0;

  const headerRight = useMemo(
    () =>
      total > 0 ? (
        <span className={styles.countBadge}>
          <LuUserX size={12} />
          {total}
        </span>
      ) : undefined,
    [total],
  );

  const issueItems: ResourceIssueItem[] = withoutResponsible.map((d) => ({
    id: d.id,
    kind: "discipline",
    title: d.name,
    issueLabel: "Sem responsável acadêmico informado",
    avatarUrl: d.avatarUrl,
    severity: "warning",
    to: eventId ? buildDisciplineDetailPath(eventId, d.id) : undefined,
  }));

  return (
    <ResourceIssueListCard
      title="Sem Responsável Acadêmico"
      items={issueItems}
      totalCount={total}
      isAttention
      headerRight={headerRight}
      emptyText="Todas as disciplinas têm responsável acadêmico informado."
      emptyTitle="Tudo certo"
      emptyIcon={<LuUserCheck aria-hidden="true" />}
      onViewAll={onViewAll}
    />
  );
};

export default DisciplineWithoutResponsibleSectionCard;
