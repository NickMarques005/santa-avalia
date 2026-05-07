import React, { useEffect } from "react";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import styles from "./CurrentEventViewProjectsPage.module.scss";
import EventProjectsGrid from "./components/EventProjectsGrid";
import { useCurrentEventView } from "@/features/events/contexts/CurrentEventViewContext/useCurrentEventView";
import { LuFolderOpen } from "react-icons/lu";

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
    <CustomWrapper className={styles.wrapper}>
      <ContentGroup
        title="Projetos Vinculados"
        groupIcon={<LuFolderOpen color="currentColor" />}
        groupIconSize={20}
        hasDivider={true}
        className={styles.group}
        smallContent={
          <div className={styles.headerSmall}>
            <small className={styles.totalText}>
              {total} projeto{total !== 1 ? "s" : ""}
            </small>
          </div>
        }
      >
        <div className={styles.inner}>
          <EventProjectsGrid
            projects={eventProjects ?? []}
            onOpenProject={handleOpen}
          />
        </div>
      </ContentGroup>
    </CustomWrapper>
  );
};

export default CurrentEventViewProjectsPage;
