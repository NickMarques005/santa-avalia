import React from "react";
import { LuLink } from "react-icons/lu";
import ResourceIssueListCard from "@/features/events/subfeatures/edit/components/EditEventResourcesStructure/components/ResourceIssueListCard/ResourceIssueListCard";
import { ResourceIssueItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";
import { buildProjectFormLinkDetailPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";

interface FormLinkageSectionCardProps {
  items: SessionFormAssignmentItem[];
  totalCount?: number;
  // Pra montar o `to` de cada item (LinkCard) — rota do vínculo específico.
  eventId: string | null;
  onViewAll?: () => void;
}

const MAX_VISIBLE = 6;

// Mostra vínculos projeto<->formulário que JÁ EXISTEM (não mais os "gaps" de
// useFormLinkageGaps, que é sobre o que falta vincular) — ver
// EditProjectResourcePage, que agora alimenta isto com
// useListEventFormAssignments em vez de useFormLinkageGaps.
const FormLinkageSectionCard: React.FC<FormLinkageSectionCardProps> = ({
  items,
  totalCount,
  eventId,
  onViewAll,
}) => {
  const issueItems: ResourceIssueItem[] = items.map((item) => ({
    id: item.assignmentId,
    kind: "form",
    title: item.projectName,
    issueLabel: item.formTitle,
    avatarUrl: item.formSnapshotUrl ?? item.projectAvatarUrl,
    to: eventId ? buildProjectFormLinkDetailPath(eventId, item.assignmentId) : undefined,
  }));

  return (
    <ResourceIssueListCard
      title="Vínculos de formulário"
      items={issueItems}
      maxVisible={MAX_VISIBLE}
      totalCount={totalCount}
      onViewAll={onViewAll}
      emptyText="Nenhum formulário vinculado a um projeto ainda."
      emptyTitle="Nenhum vínculo criado"
      emptyIcon={<LuLink aria-hidden="true" />}
    />
  );
};

export default FormLinkageSectionCard;
