import React, { useMemo } from "react";
import { LuTriangleAlert, LuCircleCheckBig } from "react-icons/lu";
import ResourceIssueListCard from "../ResourceIssueListCard/ResourceIssueListCard";
import {
  ResourceAttentionItem,
  ResourceIssueItem,
} from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import {
  buildProjectDetailPath,
  buildFormDetailPath,
} from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import styles from "./ResourceAttentionSectionCard.module.scss";

const MAX_VISIBLE = 5;

interface ResourceAttentionSectionCardProps {
  items: ResourceAttentionItem[];
  // Pra montar o `to` de cada item (LinkCard) — só projeto e formulário têm
  // sinal de atenção hoje, ambos com rota de detalhe sob o evento.
  eventId: string | null;
  // ativa o filtro "Em atenção" na tabela/grid principal — ver
  // attentionFilterControls em useEventProjectControls/useEventFormControls.
  onViewAll?: () => void;
}

const ResourceAttentionSectionCard: React.FC<ResourceAttentionSectionCardProps> = ({
  items,
  eventId,
  onViewAll,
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
    avatarUrl: item.avatarUrl ?? undefined,
    severity: item.severity,
    to:
      eventId && item.kind === "project"
        ? buildProjectDetailPath(eventId, item.id)
        : eventId && item.kind === "form"
          ? buildFormDetailPath(eventId, item.id)
          : undefined,
  }));

  return (
    <ResourceIssueListCard
      title="Em atenção"
      items={issueItems}
      isAttention
      // só trunca quando há pra onde mandar o resto (onViewAll) — sem
      // filtro real (ex: EditOverviewResourcePage) mostraria itens
      // escondidos sem nenhuma forma de vê-los.
      maxVisible={onViewAll ? MAX_VISIBLE : undefined}
      headerRight={headerRight}
      emptyText="Nenhum item precisa de atenção agora."
      emptyTitle="Tudo em dia"
      emptyIcon={<LuCircleCheckBig aria-hidden="true" />}
      onViewAll={onViewAll}
    />
  );
};

export default ResourceAttentionSectionCard;
