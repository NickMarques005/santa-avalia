import React, { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { HiArrowLeft } from "react-icons/hi2";
import clsx from "clsx";
import pageStyles from "../../EditEventPages.module.scss";
import styles from "./EditProjectDetailPage.module.scss";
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
import { useRegisterResourceBreadcrumbLabel } from "@/features/events/subfeatures/edit/contexts/ResourceBreadcrumbLabelsContext";
import {
  getCompleteResourcePath,
  buildDisciplineDetailPath,
  buildFormDetailPath,
  buildProjectDetailPath,
  buildProjectFormLinkDetailPath,
} from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { useGetEventProjectById } from "@/features/projects/services/useGetEventProjectById.api";
import { useProjectDetailActions } from "./hooks/useProjectDetailActions";
import { useListProjectFormAssignments } from "@/features/form/services/form-assignment/useListProjectFormAssignments.api";
import { useListEventForms } from "@/features/form/services/useListEventForms.api";
import { useListEventDisciplines } from "@/features/disciplines/services/useListEventDisciplines.api";
import { useLinkDisciplineProjects } from "@/features/events/subfeatures/edit/contexts/LinkDisciplineProjectsContext";
import { useFormAssignmentActions } from "@/features/form/hooks/useFormAssignmentActions";
import { mapFormAssignmentsToProjectFormAssignmentView } from "@/features/form/helpers/mapFormAssignmentsToProjectFormAssignmentView.helper";
import { useProjectPublishReadiness } from "@/features/projects/hooks/useProjectPublishReadiness";
import ProjectDetailHeader from "./components/ProjectDetailHeader";
import ProjectDisciplinesSection from "./components/ProjectDisciplinesSection";
import ProjectFormsSection from "./components/ProjectFormsSection";
import ProjectTeamSection from "./components/ProjectTeamSection";
import EditProjectTeamFloatingPanel from "./components/ProjectTeamSection/EditProjectTeamFloatingPanel";
import ProjectActivitySection from "./components/ProjectActivitySection";
import { ProjectDetailActionValue } from "./constants/projectDetailActions";
import type { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import type { ProjectDisciplineLink } from "@/features/events/subfeatures/edit/types/project/edit-project.types";

const EditProjectDetailPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;
  const navigate = useNavigate();
  const { isMobileLargeDown } = useResponsive();

  const { data: project, isLoading, isError } = useGetEventProjectById(eventId, projectId);
  const isNotFound = isError || (!isLoading && !project);

  useRegisterResourceBreadcrumbLabel(projectId, project?.name);

  const backPath = eventId
    ? getCompleteResourcePath(eventId, "PROJECTS")
    : "#";

  const {
    handleDuplicate,
    handlePublish,
    handleUnpublish,
    handleEmergencyUnpublish,
    canEmergencyUnpublish,
    handleArchive,
    handleDelete,
    handleUnlinkDiscipline,
    handleUnlinkAllResources,
    handleOpenEditSidebar,
    handleOpenAttachDisciplines,
    handleOpenLinkForms,
    confirmationProps: projectConfirmationProps,
    isMutating,
  } = useProjectDetailActions({
    eventId,
    onDeleted: () => navigate(backPath),
  });

  const { open: openLinkDisciplineProjects } = useLinkDisciplineProjects();

  const assignmentsQuery = useListProjectFormAssignments(eventId, project?.id, {
    enabled: !!project,
  });
  const assignments = useMemo(() => assignmentsQuery.data ?? [], [assignmentsQuery.data]);

  // Busca compacta só pelos forms de fato referenciados pelos
  // FormAssignments deste projeto (tipicamente 1-5), não o catálogo inteiro
  // do evento — ver progress/RDN-3D-linked-resources-compact-endpoints.md §2.
  const assignmentFormIds = useMemo(
    () => Array.from(new Set(assignments.map((a) => a.formId))),
    [assignments],
  );
  const formsQuery = useListEventForms({
    eventId,
    ids: assignmentFormIds,
    limit: assignmentFormIds.length || 1,
    enabled: assignmentFormIds.length > 0,
  });
  const formsById = useMemo(() => {
    const map = new Map<string, EditFormItem>();
    (formsQuery.data?.data ?? []).forEach((f) => map.set(f.id, f));
    return map;
  }, [formsQuery.data]);

  // Mesma lógica pro lado disciplinas — só resolve os poucos ids que o
  // projeto já referencia (disciplineIds), sem depender de um join
  // hidratado pelo backend em GET /projects/:id nem buscar o catálogo
  // inteiro do evento.
  const disciplineIds = project?.disciplineIds ?? [];
  const disciplinesQuery = useListEventDisciplines({
    eventId,
    ids: disciplineIds,
    limit: disciplineIds.length || 1,
    enabled: disciplineIds.length > 0,
  });
  const projectDisciplines = useMemo<ProjectDisciplineLink[]>(
    () =>
      (disciplinesQuery.data?.data ?? []).map((d) => ({
        id: d.id,
        name: d.name,
        avatarUrl: d.avatarUrl,
        isTemplate: d.isTemplate,
        academicResponsibles: d.academicResponsibles,
      })),
    [disciplinesQuery.data],
  );

  const assignmentViews = useMemo(
    () => mapFormAssignmentsToProjectFormAssignmentView(assignments, formsById),
    [assignments, formsById],
  );
  const assignmentById = useMemo(
    () => new Map(assignments.map((a) => [a.id, a])),
    [assignments],
  );

  const {
    handleEdit: handleEditAssignment,
    handleRemove: handleRemoveAssignment,
    handleRemoveMany: handleRemoveManyAssignments,
    confirmationProps: assignmentConfirmationProps,
  } = useFormAssignmentActions({ eventId });

  // Modo de seleção da seção "Formulários vinculados" — mesmo padrão de
  // EditDisciplineDetailPage/EditFormDetailPage, chave de seleção é o
  // assignmentId (o que é removido é o vínculo, não o form em si).
  const [isSelectingForms, setIsSelectingForms] = useState(false);
  const formSelection = useSelection<string>();

  const handleCancelSelectingForms = () => {
    setIsSelectingForms(false);
    formSelection.deselectAll();
  };

  const [isTeamPanelOpen, setIsTeamPanelOpen] = useState(false);

  const formRows = useMemo(
    () =>
      assignmentViews.map((view) => {
        const raw = assignmentById.get(view.assignmentId);
        return {
          view,
          onEdit: () => {
            if (raw && project) handleEditAssignment(raw, project.id, project.isPublished);
          },
          onRemove: () => {
            if (raw && project) handleRemoveAssignment(raw, project.id, project.isPublished);
          },
          onViewDetails: () => {
            if (eventId) navigate(buildProjectFormLinkDetailPath(eventId, view.assignmentId));
          },
        };
      }),
    [assignmentViews, assignmentById, project, handleEditAssignment, handleRemoveAssignment, eventId, navigate],
  );

  const readiness = useProjectPublishReadiness({
    eventId,
    projectId: project?.id,
    enabled: !!project,
  });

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

  if (isNotFound || !project) {
    return (
      <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}>
        <ButtonLink
          to={backPath}
          variant="ghost"
          scheme="neutral"
          width={"fit-content"}
          leftIcon={HiArrowLeft}
        >
          Voltar para Projetos
        </ButtonLink>
        <EmptyStateFallback
          title="Projeto não encontrado"
          description="Esse projeto pode ter sido excluído ou o link está incorreto."
          centered
        />
      </div>
    );
  }

  const handleTogglePublish = () =>
    project.isPublished ? handleUnpublish(project) : handlePublish(project);

  const handleMoreAction = (value: ProjectDetailActionValue) => {
    if (value === "duplicate") {
      void handleDuplicate(project)?.then((created) => {
        if (created && eventId) {
          navigate(buildProjectDetailPath(eventId, created.id));
        }
      });
      return;
    }
    if (value === "archive") {
      handleArchive(project);
      return;
    }
    if (value === "attachDisciplines") {
      handleOpenAttachDisciplines(project);
      return;
    }
    if (value === "linkForms") {
      handleOpenLinkForms(project);
      return;
    }
    if (value === "emergencyUnpublish") {
      handleEmergencyUnpublish(project);
      return;
    }
    if (value === "unlinkAllResources") {
      void handleUnlinkAllResources(project, assignments.map((a) => a.id));
      return;
    }
  };

  const handleOpenDiscipline = (disciplineId: string) => {
    if (!eventId) return;
    navigate(buildDisciplineDetailPath(eventId, disciplineId));
  };

  const handleOpenForm = (formId: string) => {
    if (!eventId) return;
    navigate(buildFormDetailPath(eventId, formId));
  };

  const handleUnlinkSelectedForms = () => {
    const selected = assignmentViews.filter((view) =>
      formSelection.isSelected(view.assignmentId),
    );
    void handleRemoveManyAssignments(
      selected.map((view) => ({
        assignmentId: view.assignmentId,
        projectId: project.id,
        isPublished: project.isPublished,
      })),
    )?.then((succeededIds) => {
      if (succeededIds) handleCancelSelectingForms();
    });
  };

  return (
    <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}>
      <ButtonLink
        to={backPath}
        variant="ghost"
        scheme="neutral"
        leftIcon={HiArrowLeft}
        width={"fit-content"}
      >
        Voltar para Projetos
      </ButtonLink>

      <CustomWrapper variant="outlined">
        <ProjectDetailHeader
          project={project}
          onTogglePublish={handleTogglePublish}
          onEdit={() => handleOpenEditSidebar(project)}
          onDelete={() => handleDelete(project)}
          isTogglingPublish={isMutating}
          onSelectMoreAction={handleMoreAction}
          canPublish={readiness.canPublish}
          publishBlockedReason={readiness.reason}
          canEmergencyUnpublish={canEmergencyUnpublish}
          hasLinkedResources={
            (project.disciplineIds?.length ?? 0) > 0 || assignments.length > 0
          }
        />
      </CustomWrapper>

      <SectionGrid columns={isMobileLargeDown ? "1fr" : "1fr 1fr"} gap="md">
        <SectionGridItem fullRow>
          <CustomWrapper variant="outlined">
            <ProjectDisciplinesSection
              disciplines={projectDisciplines}
              isLoading={disciplinesQuery.isLoading}
              onOpenDiscipline={handleOpenDiscipline}
              onAttachDisciplines={() => handleOpenAttachDisciplines(project)}
              onUnlinkDiscipline={(discipline) =>
                handleUnlinkDiscipline(project, discipline)
              }
              onAttachDisciplineToOtherProject={(discipline) =>
                openLinkDisciplineProjects(discipline)
              }
            />
          </CustomWrapper>
        </SectionGridItem>

        <SectionGridItem fullRow>
          <CustomWrapper variant="outlined">
            <ProjectFormsSection
              rows={formRows}
              isLoading={assignmentsQuery.isLoading || formsQuery.isLoading}
              onOpenForm={handleOpenForm}
              onLinkForms={() => handleOpenLinkForms(project)}
              linkDisabled={project.isPublished}
              linkDisabledReason={
                project.isPublished
                  ? "Despublique o projeto para vincular novos formulários."
                  : undefined
              }
              actionsDisabled={project.isPublished}
              selection={formSelection}
              isSelecting={isSelectingForms}
              onStartSelecting={() => setIsSelectingForms(true)}
              onCancelSelecting={handleCancelSelectingForms}
              onUnlinkSelected={handleUnlinkSelectedForms}
            />
          </CustomWrapper>
        </SectionGridItem>

        <SectionGridItem>
          <CustomWrapper variant="outlined">
            <ProjectTeamSection
              members={project.groupMembers}
              onEditTeam={() => setIsTeamPanelOpen(true)}
            />
          </CustomWrapper>
        </SectionGridItem>

        <SectionGridItem>
          <CustomWrapper variant="outlined">
            <ProjectActivitySection
              activity={project.recentActivity}
              eventId={eventId}
            />
          </CustomWrapper>
        </SectionGridItem>
      </SectionGrid>

      <EditProjectTeamFloatingPanel
        isOpen={isTeamPanelOpen}
        onClose={() => setIsTeamPanelOpen(false)}
        eventId={eventId}
        project={project}
      />

      <ConfirmationFloatingPanel {...projectConfirmationProps} />
      <ConfirmationFloatingPanel {...assignmentConfirmationProps} />
    </div>
  );
};

export default EditProjectDetailPage;
