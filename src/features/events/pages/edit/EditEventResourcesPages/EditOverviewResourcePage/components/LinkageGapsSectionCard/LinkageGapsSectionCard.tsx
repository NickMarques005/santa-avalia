import React from "react";
import { LuLink } from "react-icons/lu";
import ResourceIssueListCard from "@/features/events/components/EditEventResourcesStructure/components/ResourceIssueListCard/ResourceIssueListCard";
import {
  LinkageGapItem,
  ResourceIssueItem,
} from "@/features/events/types/edit/resource/resource-overview.types";

interface LinkageGapsSectionCardProps {
  items: LinkageGapItem[];
}

const MAX_VISIBLE = 4;

const LinkageGapsSectionCard: React.FC<LinkageGapsSectionCardProps> = ({ items }) => {
  const issueItems: ResourceIssueItem[] = items.map((item) => ({
    id: item.id,
    kind: item.kind,
    title: item.name,
    issueLabel: item.reason,
  }));

  return (
    <ResourceIssueListCard
      title="Vínculos incompletos"
      items={issueItems}
      maxVisible={MAX_VISIBLE}
      emptyText="Nenhum vínculo pendente — tudo conectado corretamente."
      emptyTitle="Tudo conectado"
      emptyIcon={<LuLink aria-hidden="true" />}
    />
  );
};

export default LinkageGapsSectionCard;
