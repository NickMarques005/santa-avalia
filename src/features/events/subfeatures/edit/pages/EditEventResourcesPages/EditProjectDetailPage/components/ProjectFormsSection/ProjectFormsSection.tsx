import React from "react";
import { LuFileText, LuLink, LuUnlink } from "react-icons/lu";
import { TiDelete } from "react-icons/ti";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import CollapsibleActionGroup from "@/shared/components/composition/action-bar/CollapsibleActionGroup";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import SelectableWrapper from "@/shared/components/controls/toggle/selectable/SelectableWrapper";
import ProjectFormAssignmentCard from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/components/ProjectFormAssignmentCard";
import { usePaginatedItems } from "@/shared/hooks/data/usePaginatedItems";
import { ProjectFormAssignmentView } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import type { SelectionState } from "@/shared/types/ui/selection.types";
import { IoDocumentAttachOutline } from "react-icons/io5";
import styles from "./ProjectFormsSection.module.scss";

const PAGE_SIZE = 10;

export interface ProjectFormAssignmentRow {
  view: ProjectFormAssignmentView;
  onEdit: () => void;
  onRemove: () => void;
  onViewDetails: () => void;
}

interface ProjectFormsSectionProps {
  rows: ProjectFormAssignmentRow[];
  isLoading?: boolean;
  onOpenForm: (formId: string) => void;
  onLinkForms: () => void;
  linkDisabled?: boolean;
  linkDisabledReason?: string;
  actionsDisabled?: boolean;
  // Mesmo par SelectableWrapper + useSelection usado em
  // DisciplineLinkedProjectsSection/FormLinkedProjectSection — seleção
  // múltipla pra remover vários vínculos de formulário de uma vez, só
  // ativa quando o usuário clica em "Desvincular formulários".
  selection?: SelectionState<string>;
  isSelecting?: boolean;
  onStartSelecting?: () => void;
  onCancelSelecting?: () => void;
  onUnlinkSelected?: () => void;
}

const ProjectFormsSection: React.FC<ProjectFormsSectionProps> = ({
  rows,
  isLoading = false,
  onOpenForm,
  onLinkForms,
  linkDisabled = false,
  linkDisabledReason,
  actionsDisabled = false,
  selection,
  isSelecting = false,
  onStartSelecting,
  onCancelSelecting,
  onUnlinkSelected,
}) => {
  const { page, setPage, totalPages, pageItems } = usePaginatedItems(
    rows,
    PAGE_SIZE,
  );

  return (
    <ContentSection
      title="Formulários vinculados"
      groupIcon={LuFileText}
      headerSmallContent={
        isSelecting ? (
          <CollapsibleActionGroup
            leading={
              <span className={styles.selectionCount}>
                {selection?.count ?? 0} selecionado{selection?.count === 1 ? "" : "s"}
              </span>
            }
            actions={[
              {
                value: "unlinkSelected",
                label: "Desvincular selecionados",
                icon: LuUnlink,
                scheme: "danger",
                disabled: !selection?.count,
                onClick: onUnlinkSelected,
              },
              {
                value: "cancel",
                label: "Cancelar",
                icon: TiDelete,
                variant: "glass",
                scheme: "primary",
                onClick: onCancelSelecting,
              },
            ]}
          />
        ) : (
          <CollapsibleActionGroup
            actions={[
              {
                value: "startSelecting",
                label: "Desvincular formulários",
                icon: LuUnlink,
                scheme: "danger",
                hidden: !(rows.length > 0 && onStartSelecting),
                disabled: actionsDisabled,
                tooltip: actionsDisabled
                  ? "Despublique o projeto para desvincular formulários."
                  : undefined,
                onClick: onStartSelecting,
              },
              {
                value: "linkForms",
                label: "Vincular Formulário",
                icon: LuLink,
                disabled: linkDisabled,
                tooltip: linkDisabled ? linkDisabledReason : undefined,
                onClick: onLinkForms,
              },
            ]}
          />
        )
      }
    >
      <BaseGrid
        items={pageItems}
        initialLoading={isLoading && rows.length === 0}
        minCardWidth={220}
        gap={12}
        usePagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
        emptyComponent={
          <EmptyStateFallback
            title="Nenhum formulário vinculado"
            description="Vincule formulários pra coletar avaliações relacionadas a esse projeto."
            icon={<IoDocumentAttachOutline />}
          />
        }
        renderCard={({ view, onEdit, onRemove, onViewDetails }) => {
          const card = (
            <ProjectFormAssignmentCard
              view={view}
              onOpen={onOpenForm}
              onEdit={onEdit}
              onRemove={onRemove}
              onViewDetails={onViewDetails}
              actionsDisabled={actionsDisabled}
            />
          );

          if (!isSelecting || !selection) return card;

          return (
            <SelectableWrapper
              key={view.assignmentId}
              selected={selection.isSelected(view.assignmentId)}
              onToggle={() => selection.toggle(view.assignmentId)}
              ariaLabel={`Selecionar ${view.formTitle}`}
            >
              {card}
            </SelectableWrapper>
          );
        }}
      />
    </ContentSection>
  );
};

export default ProjectFormsSection;
