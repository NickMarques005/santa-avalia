import React from "react";
import clsx from "clsx";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import styles from "./ProjectsSection.module.scss";
import { useProjectsCarousel } from "./hooks/useProjectsCarousel";
import ProjectsSectionHeader from "./components/ProjectsSectionHeader";
import ProjectCard from "./components/ProjectCard";
import MoreProjectsCard from "./components/MoreProjectsCard";
import type { CompactProjectViewItemData } from "@/features/projects/types/project.item.types";

interface ProjectsSectionProps {
  projects?: CompactProjectViewItemData[];
  total?: number;
  onViewAll?: () => void;
  onOpenProject?: (project: CompactProjectViewItemData) => void;
}

const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects = [],
  total,
  onViewAll,
}) => {
  const resolvedTotal = total ?? projects.length;
  const extraCount = Math.max(0, resolvedTotal - projects.length);
  const itemsLength = projects.length + (extraCount > 0 ? 1 : 0);

  const {
    trackRef,
    setItemRef,
    itemsPerView,
    canScrollLeft,
    canScrollRight,
    isDragging,
    activePage,
    pageCount,
    scrollByDirection,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleItemClickCapture,
  } = useProjectsCarousel({ itemsLength });

  if (resolvedTotal === 0) return null;

  return (
    <CustomWrapper fullHeight={false}>
      <section
        className={styles.projectsWrapper}
        aria-labelledby="event-projects-title"
      >
        <ProjectsSectionHeader
          currentPage={activePage}
          pageCount={pageCount}
          canScrollLeft={canScrollLeft}
          canScrollRight={canScrollRight}
          onScrollPrev={() => scrollByDirection(-1)}
          onScrollNext={() => scrollByDirection(1)}
        />

        <div
          ref={trackRef}
          className={clsx(styles.carouselTrack, {
            [styles.dragging]: isDragging,
          })}
          style={{ "--items-per-view": itemsPerView } as React.CSSProperties}
          onPointerDown={handlePointerDown}
          onPointerMove={isDragging ? handlePointerMove : undefined}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onClickCapture={handleItemClickCapture}
          role="list"
        >
          {projects.map((project, index) => (
            <div
              key={project.id}
              ref={setItemRef(index)}
              className={styles.carouselItem}
              role="listitem"
            >
              <ProjectCard
                project={project}
                index={index}
                leading={index === 0}
              />
            </div>
          ))}

          {extraCount > 0 && (
            <div
              ref={setItemRef(projects.length)}
              className={styles.carouselItem}
              role="listitem"
            >
              <MoreProjectsCard extraCount={extraCount} onOpen={onViewAll} />
            </div>
          )}
        </div>
      </section>
    </CustomWrapper>
  );
};

export default ProjectsSection;
