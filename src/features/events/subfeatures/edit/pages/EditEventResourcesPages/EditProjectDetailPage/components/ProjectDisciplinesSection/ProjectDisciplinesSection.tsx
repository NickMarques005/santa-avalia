import React from "react";
import { LuLibrary, LuLink } from "react-icons/lu";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import CollapsibleActionGroup from "@/shared/components/composition/action-bar/CollapsibleActionGroup";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import DisciplinePillCard from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/components/DisciplinePillCard";
import { usePaginatedItems } from "@/shared/hooks/data/usePaginatedItems";
import { ProjectDisciplineLink } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import { RiBookShelfLine } from "react-icons/ri";

const PAGE_SIZE = 10;

interface ProjectDisciplinesSectionProps {
  disciplines?: ProjectDisciplineLink[];
  isLoading?: boolean;
  onOpenDiscipline: (disciplineId: string) => void;
  onAttachDisciplines: () => void;
  onUnlinkDiscipline?: (discipline: ProjectDisciplineLink) => void;
  onAttachDisciplineToOtherProject?: (discipline: ProjectDisciplineLink) => void;
}

const ProjectDisciplinesSection: React.FC<ProjectDisciplinesSectionProps> = ({
  disciplines = [],
  isLoading = false,
  onOpenDiscipline,
  onAttachDisciplines,
  onUnlinkDiscipline,
  onAttachDisciplineToOtherProject,
}) => {
  const { page, setPage, totalPages, pageItems } = usePaginatedItems(
    disciplines,
    PAGE_SIZE,
  );

  return (
    <ContentSection
      title="Disciplinas vinculadas"
      groupIcon={LuLibrary}
      headerSmallContent={
        <CollapsibleActionGroup
          actions={[
            {
              value: "attachDisciplines",
              label: "Anexar Disciplinas",
              icon: LuLink,
              onClick: onAttachDisciplines,
            },
          ]}
        />
      }
    >
      <BaseGrid
        items={pageItems}
        initialLoading={isLoading && disciplines.length === 0}
        minCardWidth={220}
        gap={10}
        usePagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
        emptyComponent={
          <EmptyStateFallback
            title="Nenhuma disciplina vinculada"
            description="Anexe disciplinas para relacionar esse projeto a uma área de avaliação."
            icon={<RiBookShelfLine />}
          />
        }
        renderCard={(discipline) => (
          <DisciplinePillCard
            key={discipline.id}
            name={discipline.name}
            avatarUrl={discipline.avatarUrl}
            isTemplate={discipline.isTemplate}
            academicResponsibles={discipline.academicResponsibles}
            onClick={() => onOpenDiscipline(discipline.id)}
            onUnlink={
              onUnlinkDiscipline
                ? () => onUnlinkDiscipline(discipline)
                : undefined
            }
            onAttachToOtherProject={
              onAttachDisciplineToOtherProject
                ? () => onAttachDisciplineToOtherProject(discipline)
                : undefined
            }
          />
        )}
      />
    </ContentSection>
  );
};

export default ProjectDisciplinesSection;
