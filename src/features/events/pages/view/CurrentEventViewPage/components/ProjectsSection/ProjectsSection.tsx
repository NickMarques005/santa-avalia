import React from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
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
  onOpenProject,
}) => {
  const resolvedTotal = total ?? projects.length;
  const extraCount = Math.max(0, resolvedTotal - projects.length);
  const itemsLength = projects.length + (extraCount > 0 ? 1 : 0);

  const {
    trackRef,
    x,
    setItemRef,
    itemsPerView,
    maxOffset,
    canDrag,
    canScrollLeft,
    canScrollRight,
    isDragging,
    activePage,
    pageCount,
    scrollByDirection,
    handleDragStart,
    handleDragEnd,
    handleClickCapture,
    handleFocusCapture,
  } =useProjectsCarousel({ itemsLength });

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
          className={styles.carouselViewport}
          style={{ "--items-per-view": itemsPerView } as React.CSSProperties}
        >
          <motion.div
            ref={trackRef}
            className={clsx(styles.carouselTrack, {
              [styles.draggable]: canDrag,
              [styles.dragging]: isDragging,
            })}
            style={{ x }}
            drag={canDrag ? "x" : false}
            dragConstraints={{ left: -maxOffset, right: 0 }}
            dragElastic={0.12}
            dragMomentum={false}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onClickCapture={handleClickCapture}
            onFocusCapture={handleFocusCapture}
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
                  onOpen={onOpenProject}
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
          </motion.div>
        </div>
      </section>
    </CustomWrapper>
  );
};

export default ProjectsSection;
