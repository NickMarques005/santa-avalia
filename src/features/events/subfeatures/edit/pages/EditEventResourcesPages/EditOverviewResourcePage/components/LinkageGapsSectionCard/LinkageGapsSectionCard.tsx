import React from "react";
import { LuLink } from "react-icons/lu";
import ResourceIssueListCard from "@/features/events/subfeatures/edit/components/EditEventResourcesStructure/components/ResourceIssueListCard/ResourceIssueListCard";
import {
  LinkageGapItem,
  ResourceIssueItem,
} from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

interface LinkageGapsSectionCardProps {
  items: LinkageGapItem[];
  // sem nenhum recurso no evento não existe vínculo a cobrar — "tudo conectado" seria enganoso
  hasResources: boolean;
}

const MAX_VISIBLE = 4;

const LinkageGapsSectionCard: React.FC<LinkageGapsSectionCardProps> = ({ items, hasResources }) => {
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
      emptyText={
        hasResources
          ? "Nenhum vínculo pendente — tudo conectado corretamente."
          : "Não há recursos para vincular ainda — crie projetos e disciplinas primeiro."
      }
      emptyTitle={hasResources ? "Tudo conectado" : "Nada para vincular"}
      emptyIcon={<LuLink aria-hidden="true" />}
    />
  );
};

export default LinkageGapsSectionCard;
