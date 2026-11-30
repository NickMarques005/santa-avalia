import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { HiArrowLeft } from "react-icons/hi2";
import { LuUnlink } from "react-icons/lu";
import clsx from "clsx";
import pageStyles from "../../EditEventPages.module.scss";
import styles from "./EditProjectFormLinkDetailPage.module.scss";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEditFormAssignment } from "@/features/events/subfeatures/edit/contexts/EditFormAssignmentContext";
import { useRegisterResourceBreadcrumbLabel } from "@/features/events/subfeatures/edit/contexts/ResourceBreadcrumbLabelsContext";
import { useGetFormAssignmentDetail } from "@/features/form/services/form-assignment/useGetFormAssignmentDetail.api";
import { useGetEventProjectById } from "@/features/projects/services/useGetEventProjectById.api";
import { useFormAssignmentActions } from "@/features/form/hooks/useFormAssignmentActions";
import { toFormAssignment } from "@/features/form/helpers/mapEventFormAssignmentItem.helper";
import { buildProjectFormLinksPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import FormAssignmentDetailHeader from "./components/FormAssignmentDetailHeader";
import FormAssignmentSettingsSection from "./components/FormAssignmentSettingsSection";
import FormAssignmentEvaluatorsSection from "./components/FormAssignmentEvaluatorsSection";

const EditProjectFormLinkDetailPage: React.FC = () => {
  const { assignmentId } = useParams<{ assignmentId: string }>();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;
  const navigate = useNavigate();
  const { isMobileLargeDown } = useResponsive();

  const backPath = eventId ? buildProjectFormLinksPath(eventId) : "#";

  const detailQuery = useGetFormAssignmentDetail(eventId, assignmentId);
  const item = detailQuery.data;
  useRegisterResourceBreadcrumbLabel(assignmentId, item?.formTitle);

  const projectQuery = useGetEventProjectById(eventId, item?.projectId, {
    enabled: !!item,
  });
  const isProjectPublished = projectQuery.data?.isPublished ?? false;

  const { open: openEditAssignment } = useEditFormAssignment();
  const { handleRemove, confirmationProps, isMutating } = useFormAssignmentActions({ eventId });

  const isLoading = detailQuery.isLoading;
  const isNotFound = !isLoading && (detailQuery.isError || !item);

  if (isLoading) {
    return (
      <div
        className={clsx(pageStyles.content, pageStyles.maxWidthContainer, styles.loadingState)}
      >
        <BaseLoader size={32} color="#999" />
      </div>
    );
  }

  if (isNotFound || !item || !eventId) {
    return (
      <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}>
        <ButtonLink
          to={backPath}
          variant="ghost"
          scheme="neutral"
          leftIcon={HiArrowLeft}
          width={"fit-content"}
        >
          Voltar para Vínculos
        </ButtonLink>
        <EmptyStateFallback
          icon={<LuUnlink aria-hidden="true" />}
          title="Vínculo não encontrado"
          description="Esse vínculo pode ter sido removido ou o link está incorreto."
          centered
        />
      </div>
    );
  }

  const handleEdit = () => {
    openEditAssignment(toFormAssignment(item, eventId), item.projectId, isProjectPublished);
  };

  const handleRemoveClick = () => {
    handleRemove(toFormAssignment(item, eventId), item.projectId, isProjectPublished, () =>
      navigate(backPath),
    );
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
        Voltar para Vínculos
      </ButtonLink>

      <CustomWrapper variant="outlined">
        <FormAssignmentDetailHeader
          item={item}
          project={projectQuery.data}
          eventId={eventId}
          onEdit={handleEdit}
          onRemove={handleRemoveClick}
          actionsDisabled={isProjectPublished}
          isMutating={isMutating}
        />
      </CustomWrapper>

      <SectionGrid columns={isMobileLargeDown ? "1fr" : "1fr 1fr"} gap="md">
        <SectionGridItem>
          <CustomWrapper variant="outlined">
            <FormAssignmentSettingsSection item={item} />
          </CustomWrapper>
        </SectionGridItem>

        <SectionGridItem>
          <CustomWrapper variant="outlined">
            <FormAssignmentEvaluatorsSection evaluators={item.gradedEvaluators} />
          </CustomWrapper>
        </SectionGridItem>
      </SectionGrid>

      <ConfirmationFloatingPanel {...confirmationProps} />
    </div>
  );
};

export default EditProjectFormLinkDetailPage;
