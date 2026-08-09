import React, { useMemo } from "react";
import { LuUserX } from "react-icons/lu";
import ResourceIssueListCard from "@/features/events/components/EditEventResourcesStructure/components/ResourceIssueListCard/ResourceIssueListCard";
import { ResourceIssueItem } from "@/features/events/types/edit/resource/resource-overview.types";
import { EditDisciplineItem } from "@/features/events/types/edit/discipline/discipline.types";
import styles from "./DisciplineWithoutResponsibleSectionCard.module.scss";

interface DisciplineWithoutResponsibleSectionCardProps {
  disciplines: EditDisciplineItem[];
}

const DisciplineWithoutResponsibleSectionCard: React.FC<
  DisciplineWithoutResponsibleSectionCardProps
> = ({ disciplines }) => {
  const withoutResponsible = useMemo(
    () => disciplines.filter((d) => !d.academicResponsibleName),
    [disciplines],
  );

  const headerRight =
    withoutResponsible.length > 0 ? (
      <span className={styles.countBadge}>
        <LuUserX size={12} />
        {withoutResponsible.length}
      </span>
    ) : undefined;

  const issueItems: ResourceIssueItem[] = withoutResponsible.map((d) => ({
    id: d.id,
    kind: "discipline",
    title: d.name,
    issueLabel: "Sem responsável acadêmico informado",
    avatarUrl: d.avatarUrl,
    severity: "warning",
  }));

  return (
    <ResourceIssueListCard
      title="Sem Responsável Acadêmico"
      items={issueItems}
      isAttention
      headerRight={headerRight}
      emptyText="Todas as disciplinas têm responsável acadêmico informado."
    />
  );
};

export default DisciplineWithoutResponsibleSectionCard;
