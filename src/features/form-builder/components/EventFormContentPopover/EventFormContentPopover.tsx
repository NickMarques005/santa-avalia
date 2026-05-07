import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import styles from "./EventFormContentPopover.module.scss";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import { EventFormContentPopoverProps } from "./types";
import { useEventFormPopoverBehavior } from "../../hooks/ui/useEventFormPopoverBehavior";
import images from "@/shared/utils/ui/images/images";
import EventFormPopoverHeader from "./components/EventFormPopoverHeader";
import EventFormStatCard from "./components/EventFormStatCard";
import EventSection from "./components/EventSection";
import ProjectSection from "./components/ProjectSection";
import CollaboratorsSection from "./components/CollaboratorsSection";
import TimeInfoSection from "./components/TimeInfoSection";
import { LuArrowLeft } from "react-icons/lu";
import { FaListCheck, FaUsers } from "react-icons/fa6";

const EventFormContentPopover: React.FC<EventFormContentPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  formTitle,
  formDescription,
  eventName,
  eventDate,
  eventLocation,
  eventImage,
  projectName,
  projectImage,
  activeCollaborators,
  questionsCount,
  responsesCount,
  status,
  createdAt,
  updatedAt,
  placement = "bottom-start",
}) => {
  const { handleExitForm, formatDate } = useEventFormPopoverBehavior({
    onClose,
  });

  const formLogoImage = images.form_images?.logo?.santaavalia_form_icon_default;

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
        />

        <div className={styles.body}>
          {formDescription && (
            <section className={styles.sectionDescription}>
              <h4 className={styles.sectionTitle}>Descrição</h4>
              <p className={styles.descriptionText}>{formDescription}</p>
            </section>
          )}

          <EventSection
            eventName={eventName}
            eventDate={eventDate}
            eventLocation={eventLocation}
            eventImage={eventImage}
            formatDate={formatDate}
          />

          <ProjectSection
            projectName={projectName}
            projectImage={projectImage}
          />

          <CollaboratorsSection
            collaborators={activeCollaborators}
            maxVisible={6}
            avatarSize={40}
          />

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

          <TimeInfoSection
            createdAt={createdAt}
            updatedAt={updatedAt}
            formatDate={formatDate}
          />

          <div className={styles.actions}>
            <Button
              scheme="primary"
              variant="outline"
              leftIcon={LuArrowLeft}
              onClick={handleExitForm}
              size="md"
              radius="rounded"
              style={{
                width: "100%",
                maxWidth: "100%",
              }}
            >
              Sair do formulário
            </Button>
          </div>
        </div>
      </div>
    </BasePopover>
  );
};

export default EventFormContentPopover;
