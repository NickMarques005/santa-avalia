import React from "react";
import { Link } from "react-router-dom";
import styles from "./ProjectSection.module.scss";
import { ProjectSectionProps } from "./types";
import { LuChevronRight, LuFolder } from "react-icons/lu";
import { buildProjectDetailPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import BaseList from "@/shared/components/display/list/BaseList";
import IconTile from "@/shared/components/primitives/icon/IconTile";
import { usePaginatedItems } from "@/shared/hooks/data/usePaginatedItems";
import type { FormPopoverProjectItem } from "@/features/form-builder/hooks/ui/useFormInfoPopovers";

const PAGE_SIZE = 3;

const ProjectSection: React.FC<ProjectSectionProps> = ({
  eventId,
  projects = [],
}) => {
  const { page, setPage, totalPages, pageItems } = usePaginatedItems(
    projects,
    PAGE_SIZE,
  );

  return (
    <section className={styles.sectionProject}>
      <h4 className={styles.sectionTitle}>Projetos</h4>
      {projects.length === 0 ? (
        <div className={styles.emptyState}>
          <span className={styles.emptyText}>Sem projeto vinculado</span>
        </div>
      ) : (
        <BaseList<FormPopoverProjectItem>
          items={pageItems}
          gap={8}
          usePagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
          paginationSize="sm"
          paginationShowFirstLast={false}
          renderItem={(project) => {
            const projectHref = eventId
              ? buildProjectDetailPath(eventId, project.id)
              : undefined;

            const content = (
              <>
                {project.avatarUrl ? (
                  <img
                    src={project.avatarUrl}
                    alt=""
                    className={styles.projectImage}
                  />
                ) : (
                  <IconTile icon={LuFolder} size={40} color="#ef4444" />
                )}
                <span className={styles.projectName}>{project.name}</span>
                {projectHref && (
                  <LuChevronRight
                    size={16}
                    className={styles.chevron}
                    aria-hidden="true"
                  />
                )}
              </>
            );

            return projectHref ? (
              <Link to={projectHref} className={styles.projectCard}>
                {content}
              </Link>
            ) : (
              <div className={styles.projectCard}>{content}</div>
            );
          }}
        />
      )}
    </section>
  );
};

export default ProjectSection;
