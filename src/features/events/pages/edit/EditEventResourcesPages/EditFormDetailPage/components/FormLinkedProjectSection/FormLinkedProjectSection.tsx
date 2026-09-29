import React from "react";
import { LuFolderOpen, LuLink, LuUnlink } from "react-icons/lu";
import { TiDelete } from "react-icons/ti";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import CollapsibleActionGroup from "@/shared/components/composition/action-bar/CollapsibleActionGroup";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import SelectableWrapper from "@/shared/components/controls/toggle/selectable/SelectableWrapper";
import ProjectPillCard from "@/features/events/components/ProjectPillCard";
import { usePaginatedItems } from "@/shared/hooks/data/usePaginatedItems";
import { FormProjectAssignmentView } from "@/features/events/types/edit/resource/resource-overview.types";
import { RiFolderUnknowLine } from "react-icons/ri";
import type { SelectionState } from "@/shared/types/ui/selection.types";
import { buildFormLinkedProjectActions } from "./formLinkedProjectPillActions";
import styles from "./FormLinkedProjectSection.module.scss";

const PAGE_SIZE = 10;

interface FormLinkedProjectSectionProps {
  linkedProjects: FormProjectAssignmentView[];
  isLoading?: boolean;
  onOpenProject: (projectId: string) => void;
  onAlterLinkedProjects: () => void;
  onLinkOtherForms?: (project: FormProjectAssignmentView) => void;
  onUnlinkProject?: (project: FormProjectAssignmentView) => void;
  // Mesmo par SelectableWrapper + useSelection usado em
  // DisciplineLinkedProjectsSection — seleção múltipla pra remover vários
  // vínculos de uma vez, só ativa quando o usuário clica em "Desvincular
  // projetos".
  selection?: SelectionState<string>;
  isSelecting?: boolean;
  onStartSelecting?: () => void;
  onCancelSelecting?: () => void;
  onUnlinkSelected?: () => void;
}

const FormLinkedProjectSection: React.FC<FormLinkedProjectSectionProps> = ({
  linkedProjects,
  isLoading = false,
  onOpenProject,
  onAlterLinkedProjects,
  onLinkOtherForms,
  onUnlinkProject,
  selection,
  isSelecting = false,
  onStartSelecting,
  onCancelSelecting,
  onUnlinkSelected,
}) => {
  const { page, setPage, totalPages, pageItems } = usePaginatedItems(
    linkedProjects,
    PAGE_SIZE,
  );

  return (
    <ContentSection
      title="Projetos vinculados"
      groupIcon={LuFolderOpen}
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
                label: "Desvincular projetos",
                icon: LuUnlink,
                scheme: "danger",
                hidden: !(linkedProjects.length > 0 && onStartSelecting),
                onClick: onStartSelecting,
              },
              {
                value: "alterLinkedProjects",
                label: "Alterar vinculações",
                icon: LuLink,
                onClick: onAlterLinkedProjects,
              },
            ]}
          />
        )
      }
    >
      <BaseGrid
        items={pageItems}
        initialLoading={isLoading && linkedProjects.length === 0}
        minCardWidth={220}
        gap={10}
        usePagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
        emptyComponent={
          <EmptyStateFallback
            icon={<RiFolderUnknowLine />}
            title="Nenhum projeto vinculado"
            description="Vincule esse formulário a um projeto em Alterar vinculações."
          />
        }
        renderCard={(project) => {
          const actions = buildFormLinkedProjectActions({
            onLinkOtherForms: onLinkOtherForms
              ? () => onLinkOtherForms(project)
              : undefined,
            onUnlink: onUnlinkProject
              ? () => onUnlinkProject(project)
              : undefined,
          });

          const card = (
            <ProjectPillCard
              name={project.projectName}
              avatarUrl={project.projectAvatarUrl}
              isScheduled={project.projectIsScheduled}
              isPublished={project.isPublished}
              memberCount={project.memberCount}
              onClick={() => onOpenProject(project.projectId)}
              actions={actions}
              onSelectAction={(value) => {
                if (value === "linkOtherForms") onLinkOtherForms?.(project);
                if (value === "unlink") onUnlinkProject?.(project);
              }}
            />
          );

          if (!isSelecting || !selection) return card;

          return (
            <SelectableWrapper
              key={project.assignmentId}
              selected={selection.isSelected(project.assignmentId)}
              onToggle={() => selection.toggle(project.assignmentId)}
              ariaLabel={`Selecionar ${project.projectName}`}
            >
              {card}
            </SelectableWrapper>
          );
        }}
      />
    </ContentSection>
  );
};

export default FormLinkedProjectSection;
