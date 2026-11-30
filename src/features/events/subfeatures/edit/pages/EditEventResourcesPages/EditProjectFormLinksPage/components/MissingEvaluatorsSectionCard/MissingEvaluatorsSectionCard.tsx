import React, { useMemo } from "react";
import { LuTriangleAlert, LuUserCheck } from "react-icons/lu";
import ResourceIssueListCard from "@/features/events/subfeatures/edit/components/EditEventResourcesStructure/components/ResourceIssueListCard/ResourceIssueListCard";
import { ResourceIssueItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import { buildProjectFormLinkDetailPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import styles from "./MissingEvaluatorsSectionCard.module.scss";

const MAX_VISIBLE = 5;

interface MissingEvaluatorsSectionCardProps {
  items: ResourceIssueItem[];
  eventId: string | null;
  // ativa o filtro "Sem avaliadores" na tabela/grid principal — ver
  // missingEvaluatorsFilterControls em useFormLinksControls.
  onViewAll?: () => void;
}

// Mesmo miolo de ResourceAttentionSectionCard (reaproveita
// ResourceIssueListCard/ResourceIssueImageWrapper como estão), mas próprio
// pra vínculos — não estende ResourceKind pra não vazar uma categoria
// "vínculo" pra EventResourceCompositionSectionCard (Visão Geral), que não
// faz sentido pra esse recurso. Usa kind "form" só pra reaproveitar o ícone
// já existente.
const MissingEvaluatorsSectionCard: React.FC<
  MissingEvaluatorsSectionCardProps
> = ({ items, eventId, onViewAll }) => {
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
        {items.length} vínculo{items.length !== 1 && "s"}
      </span>
    ) : undefined;

  const issueItems: ResourceIssueItem[] = items.map((item) => ({
    ...item,
    to: eventId ? buildProjectFormLinkDetailPath(eventId, item.id) : undefined,
  }));

  return (
    <ResourceIssueListCard
      title="Sem Avaliadores Designados"
      items={issueItems}
      isAttention
      maxVisible={onViewAll ? MAX_VISIBLE : undefined}
      headerRight={headerRight}
      emptyText="Nenhum vínculo sem avaliador designado."
      emptyTitle="Tudo em dia"
      emptyIcon={<LuUserCheck aria-hidden="true" />}
      onViewAll={onViewAll}
    />
  );
};

export default MissingEvaluatorsSectionCard;
