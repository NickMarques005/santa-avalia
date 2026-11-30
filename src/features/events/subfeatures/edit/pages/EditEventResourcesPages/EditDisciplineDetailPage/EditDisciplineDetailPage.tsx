import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { HiArrowLeft, HiOutlineAcademicCap } from "react-icons/hi2";
import clsx from "clsx";
import pageStyles from "../../EditEventPages.module.scss";
import styles from "./EditDisciplineDetailPage.module.scss";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { useSelection } from "@/shared/hooks/ui/selection/useSelection";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEditEventDisciplineDetail } from "@/features/events/subfeatures/edit/contexts/EditEventDisciplineDetailContext";
import { useLinkDisciplineProjects } from "@/features/events/subfeatures/edit/contexts/LinkDisciplineProjectsContext";
import { useLinkProjectDisciplines } from "@/features/events/subfeatures/edit/contexts/LinkProjectDisciplinesContext";
import { useRegisterResourceBreadcrumbLabel } from "@/features/events/subfeatures/edit/contexts/ResourceBreadcrumbLabelsContext";
import {
  getCompleteResourcePath,
  buildProjectDetailPath,
  buildDisciplineDetailPath,
} from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { useDisciplineDetail } from "./hooks/useDisciplineDetail";
import { useDisciplineDetailActions } from "./hooks/useDisciplineDetailActions";
import DisciplineDetailHeader from "./components/DisciplineDetailHeader";
import DisciplineLinkedProjectsSection from "./components/DisciplineLinkedProjectsSection";
import DisciplineResponsibleSection from "./components/DisciplineResponsibleSection";
import DisciplineActivitySection from "./components/DisciplineActivitySection";
import EditDisciplineResponsiblesFloatingPanel from "./components/EditDisciplineResponsiblesFloatingPanel";
import { DisciplineDetailActionValue } from "./constants/disciplineDetailActions";

const EditDisciplineDetailPage: React.FC = () => {
  const { disciplineId } = useParams<{ disciplineId: string }>();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;
  const navigate = useNavigate();
  const { isMobileLargeDown } = useResponsive();

  const { discipline, isLoading, isNotFound } =
    useDisciplineDetail(disciplineId);

  const { open: openEditDiscipline } = useEditEventDisciplineDetail();
  const { open: openLinkProjects } = useLinkDisciplineProjects();
  const { open: openLinkProjectDisciplines } = useLinkProjectDisciplines();
  useRegisterResourceBreadcrumbLabel(disciplineId, discipline?.name);

  const backPath = eventId
    ? getCompleteResourcePath(eventId, "DISCIPLINES")
    : "#";

  const {
    handleDuplicate,
    handleDelete,
    handleUnlinkProject,
    handleUnlinkProjects,
    handleUnlinkAllProjects,
    confirmationProps,
  } = useDisciplineDetailActions({
    eventId,
    onDeleted: () => navigate(backPath),
  });

  const [isResponsiblesPanelOpen, setIsResponsiblesPanelOpen] = useState(false);

  // Modo de seleção da seção "Projetos vinculados" — só entra em cena
  // quando o usuário clica em "Desvincular projetos" (ver
  // DisciplineLinkedProjectsSection), pra não competir com o clique normal
  // do card que abre o projeto.
  const [isSelectingProjects, setIsSelectingProjects] = useState(false);
  const projectSelection = useSelection<string>();

  const handleCancelSelectingProjects = () => {
    setIsSelectingProjects(false);
    projectSelection.deselectAll();
  };

  if (isLoading) {
    return (
      <div
        className={clsx(
          pageStyles.content,
          pageStyles.maxWidthContainer,
          styles.loadingState,
        )}
      >
        <BaseLoader size={32} color="#999" />
      </div>
    );
  }

  if (isNotFound || !discipline) {
    return (
      <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}>
        <ButtonLink
          to={backPath}
          variant="ghost"
          scheme="neutral"
          width={"fit-content"}
          leftIcon={HiArrowLeft}
        >
          Voltar para Disciplinas
        </ButtonLink>
        <EmptyStateFallback
          title="Disciplina não encontrada"
          description="Essa disciplina pode ter sido excluída ou o link está incorreto."
          centered
          icon={<HiOutlineAcademicCap />}
        />
      </div>
    );
  }

  const handleEdit = () => {
    openEditDiscipline(discipline);
  };

  const handleMoreAction = (value: DisciplineDetailActionValue) => {
    if (value === "duplicate") {
      void handleDuplicate(discipline)?.then((created) => {
        if (created && eventId) {
          navigate(buildDisciplineDetailPath(eventId, created.id));
        }
      });
      return;
    }
    if (value === "attachToProject") {
      openLinkProjects(discipline);
    }
    if (value === "unlinkAllProjects") {
      void handleUnlinkAllProjects(discipline);
    }
  };

  const handleOpenProject = (projectId: string) => {
    if (!eventId) return;
    navigate(buildProjectDetailPath(eventId, projectId));
  };

  const handleUnlinkSelectedProjects = () => {
    const selectedProjects = discipline.linkedProjects.filter((project) =>
      projectSelection.isSelected(project.id),
    );
    void handleUnlinkProjects(selectedProjects, discipline)?.then((succeededIds) => {
      if (succeededIds) handleCancelSelectingProjects();
    });
  };

  return (
    <div className={clsx(pageStyles.resourceDetailContent, pageStyles.maxWidthContainer)}>
      <ButtonLink
        to={backPath}
        variant="ghost"
        scheme="neutral"
        leftIcon={HiArrowLeft}
        width={"fit-content"}
      >
        Voltar para Disciplinas
      </ButtonLink>

      <CustomWrapper variant="outlined">
        <DisciplineDetailHeader
          discipline={discipline}
          onEdit={handleEdit}
          onDelete={() => handleDelete(discipline)}
          onSelectMoreAction={handleMoreAction}
        />
      </CustomWrapper>

      <SectionGrid columns={isMobileLargeDown ? "1fr" : "1fr 1fr"} gap="md">
        <SectionGridItem fullRow>
          <CustomWrapper variant="outlined">
            <DisciplineLinkedProjectsSection
              projects={discipline.linkedProjects}
              onOpenProject={handleOpenProject}
              onAttachProjects={() => openLinkProjects(discipline)}
              onUnlinkProject={(project) =>
                handleUnlinkProject(project, discipline)
              }
              onAttachProjectToOtherDiscipline={(project) =>
                openLinkProjectDisciplines(project)
              }
              selection={projectSelection}
              isSelecting={isSelectingProjects}
              onStartSelecting={() => setIsSelectingProjects(true)}
              onCancelSelecting={handleCancelSelectingProjects}
              onUnlinkSelected={handleUnlinkSelectedProjects}
            />
          </CustomWrapper>
        </SectionGridItem>

        <SectionGridItem>
          <CustomWrapper variant="outlined">
            <DisciplineResponsibleSection
              responsibles={discipline.academicResponsibles}
              onEditResponsibles={() => setIsResponsiblesPanelOpen(true)}
            />
          </CustomWrapper>
        </SectionGridItem>

        <SectionGridItem>
          <CustomWrapper variant="outlined">
            <DisciplineActivitySection
              activity={discipline.recentActivity}
              eventId={eventId}
            />
          </CustomWrapper>
        </SectionGridItem>
      </SectionGrid>

      <EditDisciplineResponsiblesFloatingPanel
        isOpen={isResponsiblesPanelOpen}
        onClose={() => setIsResponsiblesPanelOpen(false)}
        disciplineId={discipline.id}
        eventId={eventId}
        initialResponsibles={discipline.academicResponsibles}
      />

      <ConfirmationFloatingPanel {...confirmationProps} />
    </div>
  );
};

export default EditDisciplineDetailPage;
