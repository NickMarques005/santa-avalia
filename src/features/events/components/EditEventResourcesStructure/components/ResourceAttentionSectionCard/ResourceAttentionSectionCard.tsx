import React, { useMemo } from "react";
import { LuTriangleAlert } from "react-icons/lu";
import ResourceIssueListCard from "../ResourceIssueListCard/ResourceIssueListCard";
import { ResourceIssueItem } from "@/features/events/types/edit/resource/resource-overview.types";
import { ResourceAttentionItem } from "@/features/events/mocks/eventResourcesMockData";
import styles from "./ResourceAttentionSectionCard.module.scss";

interface ResourceAttentionSectionCardProps {
  items: ResourceAttentionItem[];
}

const ResourceAttentionSectionCard: React.FC<ResourceAttentionSectionCardProps> = ({
  items,
}) => {
  const hasDanger = useMemo(
    () => items.some((item) => item.severity === "danger"),
    [items],
  );

  const headerRight =
    items.length > 0 ? (
      <span
        className={styles.countBadge}
        data-variant={hasDanger ? "danger" : "warning"}
      >
        <LuTriangleAlert size={12} />
        {items.length} recurso{items.length !== 1 && "s"}
      </span>
    ) : undefined;

  const issueItems: ResourceIssueItem[] = items.map((item) => ({
    id: item.id,
    kind: item.kind,
    title: item.title,
    issueLabel: item.description,
    avatarUrl: item.avatarUrl,
    severity: item.severity,
  }));

  return (
    <ResourceIssueListCard
      title="Em atenção"
      items={issueItems}
      isAttention
      headerRight={headerRight}
      emptyText="Nenhum item precisa de atenção agora."
    />
  );
};

export default ResourceAttentionSectionCard;
