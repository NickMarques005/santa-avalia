import React, { useEffect } from "react";
import FormCustomWrapper from "@/shared/components/form/FormCustomWrapper";
import FormGroup from "@/shared/components/form/FormGroup";
import { useCurrentEventView } from "@/features/event/contexts/CurrentEventViewContext/useCurrentEventView";
import styles from "./CurrentEventViewProjectsPage.module.scss";
import EventProjectsGrid from "../../../components/view/projects/EventProjectsGrid";

const CurrentEventViewProjectsPage: React.FC = () => {
  const {
    publicEvent,
    eventProjects,
    eventProjectsTotal,
    fetchEventProjects,
    isLoading,
  } = useCurrentEventView();

  useEffect(() => {
    if (!eventProjects) {
      fetchEventProjects().catch(console.error);
    }
  }, [eventProjects, fetchEventProjects]);

  if (!publicEvent && isLoading) return null;

  const handleOpen = (id?: string) => {
    console.log("open project", id);
  };

  const total = eventProjectsTotal ?? eventProjects?.length ?? 0;

  return (
    <FormCustomWrapper className={styles.wrapper}>
      <FormGroup
        title="Projetos Vinculados"
        groupIcon="LuFolderOpen"
        groupIconSize={20}
        hasDivider={true}
        className={styles.group}
         smallContent={
          <div className={styles.headerSmall}>
            <small className={styles.totalText}>{total} projeto{total !== 1 ? "s" : ""}</small>
          </div>
        }
      >
        <div className={styles.inner}>
          <EventProjectsGrid
            projects={eventProjects ?? []}
            onOpenProject={handleOpen}
          />
        </div>
      </FormGroup>
    </FormCustomWrapper>
  );
};

export default CurrentEventViewProjectsPage;
