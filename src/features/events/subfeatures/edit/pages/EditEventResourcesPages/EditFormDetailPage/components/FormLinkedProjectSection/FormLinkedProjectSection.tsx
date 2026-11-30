import React from "react";
import { LuFolderOpen, LuLink, LuUnlink } from "react-icons/lu";
import { TiDelete } from "react-icons/ti";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import CollapsibleActionGroup from "@/shared/components/composition/action-bar/CollapsibleActionGroup";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import SelectableWrapper from "@/shared/components/controls/toggle/selectable/SelectableWrapper";
import ProjectPillCard from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/components/ProjectPillCard";
import { usePaginatedItems } from "@/shared/hooks/data/usePaginatedItems";
import { FormProjectAssignmentView } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import { RiFolderUnknowLine } from "react-icons/ri";
import type { SelectionState } from "@/shared/types/ui/selection.types";
import { buildFormLinkedProjectActions } from "./formLinkedProjectPillActions";
import styles from "./FormLinkedProjectSection.module.scss";

const PAGE_SIZE = 10;

// Backend recusa criar/editar/remover vínculo de projeto publicado (formAssignment.service) — aqui só
// desabilitamos e explicamos. O caminho é despublicar o projeto antes.
const PUBLISHED_PROJECT_CHANGE_BLOCKED =
  "Projeto publicado não permite alterar vínculos. Despublique-o primeiro.";

interface FormLinkedProjectSectionProps {
  linkedProjects: FormProjectAssignmentView[];
  isLoading?: boolean;
  onOpenProject: (projectId: string) => void;
  onAlterLinkedProjects: () => void;
  onViewAssignment?: (project: FormProjectAssignmentView) => void;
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
  onViewAssignment,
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

  const hasUnlinkableProject = linkedProjects.some((project) => !project.isPublished);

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
                disabled: !hasUnlinkableProject,
                tooltip: hasUnlinkableProject
                  ? undefined
                  : "Todos os projetos vinculados estão publicados. Despublique-os para desvincular.",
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
            onViewAssignment: onViewAssignment
              ? () => onViewAssignment(project)
              : undefined,
            onLinkOtherForms: onLinkOtherForms
              ? () => onLinkOtherForms(project)
              : undefined,
            onUnlink: onUnlinkProject
              ? () => onUnlinkProject(project)
              : undefined,
            changeBlockedReason: project.isPublished ? PUBLISHED_PROJECT_CHANGE_BLOCKED : undefined,
          });

          const card = (
            <ProjectPillCard
              name={project.projectName}
              avatarUrl={project.projectAvatarUrl}
              isScheduled={project.projectIsScheduled}
              status={project.projectStatus}
              isPublished={project.isPublished}
              memberCount={project.memberCount}
              onClick={() => onOpenProject(project.projectId)}
              actions={actions}
              onSelectAction={(value) => {
                if (value === "viewAssignment") onViewAssignment?.(project);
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
              ariaLabel={
                project.isPublished
                  ? `${project.projectName} não pode ser desvinculado: ${PUBLISHED_PROJECT_CHANGE_BLOCKED}`
                  : `Selecionar ${project.projectName}`
              }
              disabled={project.isPublished}
              disabledReason={project.isPublished ? PUBLISHED_PROJECT_CHANGE_BLOCKED : undefined}
              alwaysVisible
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
