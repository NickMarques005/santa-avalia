import React, { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { HiArrowLeft } from "react-icons/hi2";
import clsx from "clsx";
import pageStyles from "../../EditEventPages.module.scss";
import styles from "./EditFormDetailPage.module.scss";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { useSelection } from "@/shared/hooks/ui/selection/useSelection";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useCurrentEditEvent } from "@/features/events/contexts/edit/CurrentEditEventContext";
import { useEditEventFormDetail } from "@/features/events/contexts/edit/EditEventFormDetailContext";
import { useAlterFormLinkedProjects } from "@/features/events/contexts/edit/AlterFormLinkedProjectsContext";
import { useRegisterResourceBreadcrumbLabel } from "@/features/events/contexts/edit/ResourceBreadcrumbLabelsContext";
import {
  getCompleteResourcePath,
  buildProjectDetailPath,
  buildProjectFormLinkDetailPath,
  buildFormDetailPath,
} from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { CompleteBuildFormPaths } from "@/shared/constants/paths/app/form-builder/buildFormSubPaths";
import { useListFormProjectAssignments } from "@/features/form/services/form-assignment/useListFormProjectAssignments.api";
import { useListEventProjects } from "@/features/projects/services/useListEventProjects.api";
import { mapFormAssignmentsToFormProjectAssignmentView } from "@/features/form/helpers/mapFormAssignmentsToFormProjectAssignmentView.helper";
import { getFormLockReason, getFormLockSummary, isEventLiveStatus } from "@/features/events/helpers/resourceLockReasons.helper";
import { useFormAssignmentActions } from "@/features/form/hooks/useFormAssignmentActions";
import { useLinkProjectForms } from "@/features/events/contexts/edit/LinkProjectFormsContext";
import type { FormProjectAssignmentView } from "@/features/events/types/edit/resource/resource-overview.types";
import { useFormDetail } from "./hooks/useFormDetail";
import { useFormDetailActions } from "./hooks/useFormDetailActions";
import FormDetailHeader from "./components/FormDetailHeader";
import FormLinkedProjectSection from "./components/FormLinkedProjectSection";
import FormStructureSection from "./components/FormStructureSection";
import FormActivitySection from "./components/FormActivitySection";
import { FormDetailActionValue } from "./constants/formDetailActions";
import { computeFormAttentionMessages } from "../EditFormResourcePage/helpers/computeFormAttentionMessages.helper";
import { computeFormPublishReadiness } from "@/features/form/helpers/computeFormPublishReadiness.helper";
import type { EditProjectItem } from "@/features/events/types/edit/project/edit-project.types";

const EditFormDetailPage: React.FC = () => {
  const { formId } = useParams<{ formId: string }>();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;
  const navigate = useNavigate();
  const { isMobileLargeDown } = useResponsive();

  const { form, isLoading, isNotFound } = useFormDetail(eventId, formId);
  useRegisterResourceBreadcrumbLabel(formId, form?.title);
  const { open: openFormDetail } = useEditEventFormDetail();
  const { open: openAlterLinkedProjects } = useAlterFormLinkedProjects();
  const { open: openLinkProjectForms } = useLinkProjectForms();

  // "Projetos vinculados" — busca compacta só pelos projetos de fato
  // referenciados pelos FormAssignment deste form, não o catálogo inteiro
  // do evento (ver progress/RDN-3E-form-linked-projects-endpoint.md).
  const assignmentsQuery = useListFormProjectAssignments(eventId, form?.id, {
    enabled: !!form,
  });
  const assignments = useMemo(() => assignmentsQuery.data ?? [], [assignmentsQuery.data]);
  const assignmentsById = useMemo(
    () => new Map(assignments.map((a) => [a.id, a])),
    [assignments],
  );

  const assignmentProjectIds = useMemo(
    () => Array.from(new Set(assignments.map((a) => a.projectId))),
    [assignments],
  );
  const projectsQuery = useListEventProjects({
    eventId,
    ids: assignmentProjectIds,
    limit: assignmentProjectIds.length || 1,
    enabled: assignmentProjectIds.length > 0,
  });
  const projectsById = useMemo(() => {
    const map = new Map<string, EditProjectItem>();
    (projectsQuery.data?.data ?? []).forEach((p) => map.set(p.id, p));
    return map;
  }, [projectsQuery.data]);

  const linkedProjects = useMemo(
    () => mapFormAssignmentsToFormProjectAssignmentView(assignments, projectsById),
    [assignments, projectsById],
  );

  // Formulário ligado a projeto publicado: despublicar/arquivar/excluir bloqueados (o backend recusa
  // também). Calculado dos vínculos que a página já carrega, então acompanha o estado dos projetos.
  const lockSource = useMemo(
    () => ({
      status: form?.status,
      projects: linkedProjects.map((p) => ({ name: p.projectName, isPublished: p.isPublished })),
    }),
    [linkedProjects, form?.status],
  );
  const eventStatus = currentEvent?.event?.status ?? null;
  // Evento em andamento: form publicado não volta a rascunho — o botão some e o banner aponta a revisão.
  const isLiveLocked = form?.status === "published" && isEventLiveStatus(eventStatus);
  const lockReasons = useMemo(
    () => ({
      unpublish: getFormLockReason(lockSource, "unpublish", eventStatus),
      archive: getFormLockReason(lockSource, "archive"),
      delete: getFormLockReason(lockSource, "delete"),
    }),
    [lockSource, eventStatus],
  );
  const lockSummary = useMemo(() => getFormLockSummary(lockSource, eventStatus), [lockSource, eventStatus]);

  // "Desvincular todos": projeto publicado não pode ser desvinculado (backend recusa) — some da leva;
  // se TODOS estão publicados a ação fica desabilitada, senão só avisa que os publicados ficam de fora.
  const publishedLinkedCount = linkedProjects.filter((p) => p.isPublished).length;
  const unlinkAllBlocked = linkedProjects.length > 0 && publishedLinkedCount === linkedProjects.length;
  const unlinkAllNote =
    publishedLinkedCount === 0
      ? undefined
      : unlinkAllBlocked
        ? "Todos os projetos vinculados estão publicados. Despublique-os para desvincular."
        : `${publishedLinkedCount} projeto${publishedLinkedCount === 1 ? "" : "s"} publicado${publishedLinkedCount === 1 ? "" : "s"} não ${publishedLinkedCount === 1 ? "será desvinculado" : "serão desvinculados"} — despublique primeiro.`;

  // Atenção: mesma regra da listagem (computeFormAttentionMessages), com os vínculos já carregados aqui.
  // Espera os vínculos chegarem pra não piscar "sem projeto" enquanto carrega.
  const isLinksLoading = assignmentsQuery.isLoading || projectsQuery.isLoading;
  const attentionMessages = useMemo(
    () =>
      form && !isLinksLoading
        ? computeFormAttentionMessages({
            status: form.status,
            sectionsCount: form.sectionsCount,
            projects: linkedProjects.map((p) => ({ id: p.projectId, name: p.projectName })),
          })
        : [],
    [form, isLinksLoading, linkedProjects],
  );
  const publishReadiness = form ? computeFormPublishReadiness(form) : undefined;
  const publishBlockedReason =
    form?.status === "draft" && !publishReadiness?.canPublish ? publishReadiness?.reason : undefined;

  const backPath = eventId
    ? getCompleteResourcePath(eventId, "FORMS")
    : "#";

  const {
    handleDuplicate,
    handlePublish,
    handleUnpublish,
    handleArchive,
    handleRestore,
    handleDelete,
    confirmationProps,
    isMutating,
  } = useFormDetailActions({
    eventId,
    onDeleted: () => navigate(backPath),
  });

  const {
    handleRemove: handleRemoveAssignment,
    handleRemoveMany: handleRemoveManyAssignments,
    confirmationProps: assignmentConfirmationProps,
  } = useFormAssignmentActions({ eventId });

  // Modo de seleção da seção "Projetos vinculados" — mesmo padrão de
  // EditDisciplineDetailPage, chave de seleção é o assignmentId (não o
  // projectId, já que é o vínculo que é removido).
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

  if (isNotFound || !form) {
    return (
      <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}>
        <ButtonLink
          to={backPath}
          variant="ghost"
          scheme="neutral"
          leftIcon={HiArrowLeft}
          width={"fit-content"}
        >
          Voltar para Forms
        </ButtonLink>
        <EmptyStateFallback
          title="Formulário não encontrado"
          description="Esse formulário pode ter sido excluído ou o link está incorreto."
          centered
        />
      </div>
    );
  }

  const handleEditInformation = () => openFormDetail(form);

  const handleOpenBuilder = () => {
    navigate(CompleteBuildFormPaths.ROOT.replace(":id", form.id));
  };

  const handleMoreAction = (value: FormDetailActionValue) => {
    if (value === "duplicate") {
      void handleDuplicate(form)?.then((created) => {
        if (created && eventId) {
          navigate(buildFormDetailPath(eventId, created.id));
        }
      });
      return;
    }
    if (value === "alterLinkedProjects") {
      openAlterLinkedProjects(form);
      return;
    }
    if (value === "archive") {
      handleArchive(form);
      return;
    }
    if (value === "unlinkAllProjects") {
      void handleRemoveManyAssignments(
        linkedProjects.map((p) => ({
          assignmentId: p.assignmentId,
          projectId: p.projectId,
          isPublished: p.isPublished,
        })),
        form.id,
      );
    }
  };

  const handleOpenProject = (projectId: string) => {
    if (!eventId) return;
    navigate(buildProjectDetailPath(eventId, projectId));
  };

  const handleViewAssignment = (view: FormProjectAssignmentView) => {
    if (!eventId) return;
    navigate(buildProjectFormLinkDetailPath(eventId, view.assignmentId));
  };

  const handleLinkOtherForms = (view: FormProjectAssignmentView) => {
    const project = projectsById.get(view.projectId);
    if (project) openLinkProjectForms(project);
  };

  const handleUnlinkProject = (view: FormProjectAssignmentView) => {
    const raw = assignmentsById.get(view.assignmentId);
    if (raw) handleRemoveAssignment(raw, view.projectId, view.isPublished);
  };

  const handleUnlinkSelectedProjects = () => {
    const selected = linkedProjects.filter((p) =>
      projectSelection.isSelected(p.assignmentId),
    );
    void handleRemoveManyAssignments(
      selected.map((p) => ({
        assignmentId: p.assignmentId,
        projectId: p.projectId,
        isPublished: p.isPublished,
      })),
      form.id,
    )?.then((succeededIds) => {
      if (succeededIds) handleCancelSelectingProjects();
    });
  };

  return (
    <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}>
      <ButtonLink
        to={backPath}
        variant="ghost"
        scheme="neutral"
        width={"fit-content"}
        leftIcon={HiArrowLeft}
      >
        Voltar para Forms
      </ButtonLink>

      <CustomWrapper variant="outlined">
        <FormDetailHeader
          form={form}
          onPublish={() => handlePublish(form)}
          onUnpublish={() => handleUnpublish(form)}
          onRestore={() => handleRestore(form)}
          onEditInformation={handleEditInformation}
          onOpenBuilder={handleOpenBuilder}
          onDelete={() => handleDelete(form)}
          isMutating={isMutating}
          onSelectMoreAction={handleMoreAction}
          hasLinkedProjects={linkedProjects.length > 0}
          lockReasons={lockReasons}
          lockSummary={lockSummary}
          isLiveLocked={isLiveLocked}
          unlinkAllBlocked={unlinkAllBlocked}
          unlinkAllNote={unlinkAllNote}
          attentionMessages={attentionMessages}
          publishBlockedReason={publishBlockedReason}
        />
      </CustomWrapper>

      <SectionGrid columns={isMobileLargeDown ? "1fr" : "1fr 1fr"} gap="md">
        <SectionGridItem fullRow>
          <CustomWrapper variant="outlined">
            <FormLinkedProjectSection
              linkedProjects={linkedProjects}
              isLoading={assignmentsQuery.isLoading || projectsQuery.isLoading}
              onOpenProject={handleOpenProject}
              onAlterLinkedProjects={() => openAlterLinkedProjects(form)}
              onViewAssignment={handleViewAssignment}
              onLinkOtherForms={handleLinkOtherForms}
              onUnlinkProject={handleUnlinkProject}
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
            <FormStructureSection
              sectionsCount={form.sectionsCount}
              fieldCount={form.fieldCount}
              sections={form.sections}
              themeColor={form.theme?.color}
            />
          </CustomWrapper>
        </SectionGridItem>

        <SectionGridItem>
          <CustomWrapper variant="outlined">
            <FormActivitySection
              activity={form.recentActivity}
              eventId={eventId}
            />
          </CustomWrapper>
        </SectionGridItem>
      </SectionGrid>

      <ConfirmationFloatingPanel {...confirmationProps} />
      <ConfirmationFloatingPanel {...assignmentConfirmationProps} />
    </div>
  );
};

export default EditFormDetailPage;
