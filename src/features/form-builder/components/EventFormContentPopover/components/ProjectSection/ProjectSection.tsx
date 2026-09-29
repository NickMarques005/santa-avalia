import React from "react";
import { Link } from "react-router-dom";
import styles from "./ProjectSection.module.scss";
import { ProjectSectionProps } from "./types";
import { RiFolderOpenFill } from "react-icons/ri";
import { FaChevronRight } from "react-icons/fa6";
import { buildProjectDetailPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import BaseList from "@/shared/components/display/list/BaseList";
import { usePaginatedItems } from "@/shared/hooks/data/usePaginatedItems";
import type { FormPopoverProjectItem } from "@/features/form-builder/hooks/ui/useFormInfoPopovers";

const PAGE_SIZE = 3;

const ProjectSection: React.FC<ProjectSectionProps> = ({ eventId, projects = [] }) => {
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

            return projectHref ? (
              <Link to={projectHref} className={styles.projectCard}>
                {project.avatarUrl ? (
                  <img
                    src={project.avatarUrl}
                    alt={project.name}
                    className={styles.projectImage}
                  />
                ) : (
                  <div className={styles.projectIcon}>
                    <RiFolderOpenFill size={20} color="#fff" />
                  </div>
                )}
                <span className={styles.projectName}>{project.name}</span>
                <FaChevronRight size={14} className={styles.chevron} />
              </Link>
            ) : (
              <div className={styles.projectCard}>
                {project.avatarUrl ? (
                  <img
                    src={project.avatarUrl}
                    alt={project.name}
                    className={styles.projectImage}
                  />
                ) : (
                  <div className={styles.projectIcon}>
                    <RiFolderOpenFill size={20} color="#fff" />
                  </div>
                )}
                <span className={styles.projectName}>{project.name}</span>
              </div>
            );
          }}
        />
      )}
    </section>
  );
};

export default ProjectSection;
