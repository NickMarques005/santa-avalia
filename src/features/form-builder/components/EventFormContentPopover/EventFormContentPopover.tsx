import Button from "@/shared/components/controls/toggle/button/Button";
import React, { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./EventFormContentPopover.module.scss";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import { EventFormContentPopoverProps } from "./types";
import { useEventFormPopoverBehavior } from "../../hooks/ui/useEventFormPopoverBehavior";
import images from "@/shared/utils/ui/images/images";
import EventFormPopoverHeader from "./components/EventFormPopoverHeader";
import EventFormStatCard from "./components/EventFormStatCard";
import EventSection from "./components/EventSection";
import ProjectSection from "./components/ProjectSection";
import CollaborationLiveSection from "./components/CollaborationLiveSection";
import TimeInfoSection from "./components/TimeInfoSection";
import { LuExternalLink } from "react-icons/lu";
import { FaListCheck, FaUsers } from "react-icons/fa6";
import { buildFormDetailPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";

const EventFormContentPopover: React.FC<EventFormContentPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  formId,
  formTitle,
  formDescription,
  eventId,
  eventName,
  eventDate,
  eventLocation,
  eventImage,
  projects,
  activeActors,
  questionsCount,
  responsesCount,
  status,
  createdAt,
  updatedAt,
  placement = "bottom-start",
  onEdit,
}) => {
  const { formatDate } = useEventFormPopoverBehavior();
  const navigate = useNavigate();

  const formLogoImage = images.form_images?.logo?.santaavalia_form_icon_default;

  const handleViewFormInEvent = useCallback(() => {
    if (!eventId) return;
    onClose();
    navigate(buildFormDetailPath(eventId, formId));
  }, [eventId, formId, navigate, onClose]);

  return (
    <BasePopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      className={styles.popoverContainer}
      placement={placement}
      maxWidth={"440px"}
      overflowEnabled={false}
    >
      <div className={styles.inner}>
        <EventFormPopoverHeader
          logoSrc={formLogoImage}
          title={formTitle}
          status={status}
          onEdit={onEdit}
        />

        <div className={styles.body}>
          <CollaborationLiveSection activeActors={activeActors ?? []} />

          {formDescription && (
            <section className={styles.sectionDescription}>
              <h4 className={styles.sectionTitle}>Descrição</h4>
              <p className={styles.descriptionText}>{formDescription}</p>
            </section>
          )}

          <EventSection
            eventId={eventId}
            eventName={eventName}
            eventDate={eventDate}
            eventLocation={eventLocation}
            eventImage={eventImage}
            formatDate={formatDate}
          />

          <ProjectSection eventId={eventId} projects={projects} />

          <section className={styles.statsRow}>
            <EventFormStatCard
              icon={FaListCheck}
              label="Questões"
              value={questionsCount ?? 0}
            />
            <EventFormStatCard
              icon={FaUsers}
              label="Respostas"
              value={responsesCount ?? 0}
            />
          </section>

          {eventId && (
            <Button
              scheme="primary"
              variant="outline"
              leftIcon={LuExternalLink}
              onClick={handleViewFormInEvent}
              size="md"
              radius="rounded"
              style={{
                width: "100%",
                maxWidth: "100%",
              }}
            >
              Ver formulário no evento
            </Button>
          )}

          <TimeInfoSection
            createdAt={createdAt}
            updatedAt={updatedAt}
            formatDate={formatDate}
          />
        </div>
      </div>
    </BasePopover>
  );
};

export default EventFormContentPopover;
