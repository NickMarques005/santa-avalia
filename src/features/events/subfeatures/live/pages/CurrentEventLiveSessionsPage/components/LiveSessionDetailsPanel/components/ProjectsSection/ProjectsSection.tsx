import React, { useMemo, useState } from "react";
import { TbChevronRight, TbFolderX, TbListDetails } from "react-icons/tb";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import type { OccurrenceProjectGroup } from "@/features/events/types/event.live.evaluation.types";
import LiveProjectCompactCard from "./components/LiveProjectCompactCard";
import styles from "./ProjectsSection.module.scss";

const PROJECT_PREVIEW_COUNT = 3;

interface ProjectRow {
  project: OccurrenceProjectGroup;
  totalEvaluations: number;
  completedEvaluations: number;
}

interface ProjectsSectionProps {
  projectRows: ProjectRow[];
  onProjectClick?: (projectId: string) => void;
  canGrade: boolean;
  currentUserId?: string;
  // Sessões no editar evento — só vem pra quem pode mexer nelas.
  manageSessionsPath?: string;
}

const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projectRows,
  onProjectClick,
  canGrade,
  currentUserId,
  manageSessionsPath,
}) => {
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(
    null,
  );
  const [showAllProjects, setShowAllProjects] = useState(false);

  const isEmpty = projectRows.length === 0;
  const visibleProjectRows = useMemo(
    () =>
      showAllProjects
        ? projectRows
        : projectRows.slice(0, PROJECT_PREVIEW_COUNT),
    [projectRows, showAllProjects],
  );

  return (
    <div className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>
          <TbListDetails size={16} />
          Projetos desta sessão {!isEmpty && `(${projectRows.length})`}
        </h2>
        {projectRows.length > PROJECT_PREVIEW_COUNT && (
          <button
            type="button"
            className={styles.sectionLink}
            onClick={() => setShowAllProjects((v) => !v)}
          >
            {showAllProjects
              ? "Ver menos"
              : `Ver todos (${projectRows.length})`}
            <TbChevronRight size={13} />
          </button>
        )}
      </div>

      {isEmpty ? (
        <EmptyStateFallback
          icon={<TbFolderX />}
          title="Sessão órfã"
          description="Nenhum projeto foi designado a esta sessão ainda."
          size="compact"
          variant="minimal"
          cta={
            manageSessionsPath && (
              <ButtonLink
                variant="filled"
                scheme="white"
                radius="pill"
                to={manageSessionsPath}
              >
                Gerenciar sessões
              </ButtonLink>
            )
          }
        />
      ) : (
        <ul className={styles.list}>
          {visibleProjectRows.map(
            ({ project, totalEvaluations, completedEvaluations }) => (
              <LiveProjectCompactCard
                key={project.projectId}
                project={project}
                totalEvaluations={totalEvaluations}
                completedEvaluations={completedEvaluations}
                isExpanded={expandedProjectId === project.projectId}
                onToggleExpand={() =>
                  setExpandedProjectId((current) =>
                    current === project.projectId ? null : project.projectId,
                  )
                }
                onProjectClick={onProjectClick}
                canGrade={canGrade}
                currentUserId={currentUserId}
              />
            ),
          )}
        </ul>
      )}
    </div>
  );
};

export default ProjectsSection;
