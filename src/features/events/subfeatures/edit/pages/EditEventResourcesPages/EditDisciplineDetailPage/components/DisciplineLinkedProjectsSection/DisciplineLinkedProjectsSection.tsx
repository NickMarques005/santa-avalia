import React from "react";
import { LuFolderOpen, LuFolderPlus, LuFolderX, LuUnlink } from "react-icons/lu";
import { TiDelete } from "react-icons/ti";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import CollapsibleActionGroup from "@/shared/components/composition/action-bar/CollapsibleActionGroup";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import SelectableWrapper from "@/shared/components/controls/toggle/selectable/SelectableWrapper";
import ProjectPillCard from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/components/ProjectPillCard";
import { usePaginatedItems } from "@/shared/hooks/data/usePaginatedItems";
import { DisciplineProjectLink } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";
import type { SelectionState } from "@/shared/types/ui/selection.types";
import { buildDisciplineLinkedProjectActions } from "./disciplineLinkedProjectPillActions";
import styles from "./DisciplineLinkedProjectsSection.module.scss";

const PAGE_SIZE = 10;

interface DisciplineLinkedProjectsSectionProps {
  projects: DisciplineProjectLink[];
  isLoading?: boolean;
  onOpenProject: (projectId: string) => void;
  onAttachProjects: () => void;
  onUnlinkProject?: (project: DisciplineProjectLink) => void;
  onAttachProjectToOtherDiscipline?: (project: DisciplineProjectLink) => void;
  // Seleção múltipla pra desvincular vários projetos de uma vez — mesmo
  // par SelectableWrapper + useSelection já usado em EventProjectGrid/
  // EventFormGrid, só que a seção só entra em "modo seleção" quando o
  // usuário clica em "Desvincular projetos" (aqui os cards também abrem o
  // projeto ao clicar, então checkbox sempre visível ficaria concorrendo
  // com esse clique fora do fluxo de desvincular).
  selection?: SelectionState<string>;
  isSelecting?: boolean;
  onStartSelecting?: () => void;
  onCancelSelecting?: () => void;
  onUnlinkSelected?: () => void;
}

const DisciplineLinkedProjectsSection: React.FC<DisciplineLinkedProjectsSectionProps> = ({
  projects,
  isLoading = false,
  onOpenProject,
  onAttachProjects,
  onUnlinkProject,
  onAttachProjectToOtherDiscipline,
  selection,
  isSelecting = false,
  onStartSelecting,
  onCancelSelecting,
  onUnlinkSelected,
}) => {
  const { page, setPage, totalPages, pageItems } = usePaginatedItems(
    projects,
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
            leading={
              <span className={styles.count}>
                {projects.length} {projects.length === 1 ? "projeto" : "projetos"}
              </span>
            }
            actions={[
              {
                value: "startSelecting",
                label: "Desvincular projetos",
                icon: LuUnlink,
                scheme: "danger",
                hidden: !(projects.length > 0 && onStartSelecting),
                onClick: onStartSelecting,
              },
              {
                value: "attachProjects",
                label: "Anexar a Projetos",
                icon: LuFolderPlus,
                onClick: onAttachProjects,
              },
            ]}
          />
        )
      }
    >
      <BaseGrid
        items={pageItems}
        initialLoading={isLoading && projects.length === 0}
        minCardWidth={220}
        gap={10}
        usePagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
        emptyComponent={
          <EmptyStateFallback
            title="Nenhum projeto vinculado"
            description="Anexe essa disciplina a um projeto em Mais ações."
            icon={<LuFolderX />}
          />
        }
        renderCard={(project) => {
          const actions = buildDisciplineLinkedProjectActions({
            onUnlink: onUnlinkProject
              ? () => onUnlinkProject(project)
              : undefined,
            onAttachToOtherDiscipline: onAttachProjectToOtherDiscipline
              ? () => onAttachProjectToOtherDiscipline(project)
              : undefined,
          });

          const card = (
            <ProjectPillCard
              name={project.name}
              avatarUrl={project.avatarUrl}
              isScheduled={project.isScheduled}
              status={project.status}
              isPublished={project.isPublished}
              groupMembers={project.groupMembers}
              memberCount={project.memberCount}
              onClick={() => onOpenProject(project.id)}
              actions={actions}
              onSelectAction={(value) => {
                if (value === "unlink") onUnlinkProject?.(project);
                if (value === "attachToOtherDiscipline")
                  onAttachProjectToOtherDiscipline?.(project);
              }}
            />
          );

          if (!isSelecting || !selection) return card;

          return (
            <SelectableWrapper
              key={project.id}
              selected={selection.isSelected(project.id)}
              onToggle={() => selection.toggle(project.id)}
              ariaLabel={`Selecionar ${project.name}`}
            >
              {card}
            </SelectableWrapper>
          );
        }}
      />
    </ContentSection>
  );
};

export default DisciplineLinkedProjectsSection;
