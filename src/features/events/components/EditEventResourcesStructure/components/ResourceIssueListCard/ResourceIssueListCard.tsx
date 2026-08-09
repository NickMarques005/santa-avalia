import React from "react";
import { LuArrowRight } from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import ResourceIssueImageWrapper from "./components/ResourceIssueImageWrapper/ResourceIssueImageWrapper";
import { ResourceIssueItem } from "@/features/events/types/edit/resource/resource-overview.types";
import styles from "./ResourceIssueListCard.module.scss";

interface ResourceIssueListCardProps {
  title: string;
  items: ResourceIssueItem[];
  isAttention?: boolean;
  maxVisible?: number;
  headerRight?: React.ReactNode;
  emptyText?: string;
  viewAllLabel?: string;
}

const ResourceIssueListCard: React.FC<ResourceIssueListCardProps> = ({
  title,
  items,
  isAttention = false,
  maxVisible,
  headerRight,
  emptyText = "Nenhum item encontrado.",
  viewAllLabel = "Ver todos",
}) => {
  const visibleItems = maxVisible ? items.slice(0, maxVisible) : items;
  const hiddenCount = items.length - visibleItems.length;

  const showViewAllLink = maxVisible ? hiddenCount > 0 : items.length > 0;
  const resolvedViewAllLabel =
    maxVisible && hiddenCount > 0 ? `Ver mais ${hiddenCount}` : viewAllLabel;

  const defaultHeaderRight =
    items.length > 0 ? (
      <span className={styles.countBadge}>{items.length}</span>
    ) : undefined;

  return (
    <PageSectionCard
      title={title}
      headerRight={headerRight ?? defaultHeaderRight}
    >
      <div className={styles.list}>
        {visibleItems.map((item) => (
          <div key={`${item.kind}-${item.id}`} className={styles.item}>
            <ResourceIssueImageWrapper
              kind={item.kind}
              imageUrl={item.avatarUrl}
              isAttention={isAttention}
              severity={item.severity}
            />
            <div className={styles.itemInfo}>
              <span className={styles.itemTitle}>{item.title}</span>
              <span className={styles.itemDesc}>{item.issueLabel}</span>
            </div>
          </div>
        ))}

        {items.length === 0 && <p className={styles.emptyText}>{emptyText}</p>}
      </div>

      {showViewAllLink && (
        <ButtonLink
          href="#"
          variant="outline"
          scheme="primary"
          rightIcon={LuArrowRight}
          className={styles.viewAllLink}
        >
          {resolvedViewAllLabel}
        </ButtonLink>
      )}
    </PageSectionCard>
  );
};

export default ResourceIssueListCard;
