import React from "react";
import clsx from "clsx";
import styles from "./DefaultProjectGridCard.module.scss";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import { Project } from "@/features/projects/types/project.types";
import { DisciplineItem } from "@/features/disciplines/types/discipline.types";
import { RiFolderOpenFill } from "react-icons/ri";
import { FaClipboardCheck, FaFileLines, FaUsers } from "react-icons/fa6";

interface DefaultProjectGridCardProps {
  project: Project;
  disciplines?: DisciplineItem[];
  evaluationsCount?: number;
  className?: string;
  onClick?: () => void;
}

const statusLabels: Record<string, string> = {
  draft: "Rascunho",
  submitted: "Submetido",
  presented: "Apresentado",
  not_presented: "Não Apresentado",
};

const statusColors: Record<string, string> = {
  draft: styles.statusDraft,
  submitted: styles.statusSubmitted,
  presented: styles.statusPresented,
  not_presented: styles.statusNotPresented,
};

const DefaultProjectGridCard: React.FC<DefaultProjectGridCardProps> = ({
  project,
  disciplines = [],
  evaluationsCount = 0,
  className,
  onClick,
}) => {
  const hasImage = !!project.image?.url;
  const statusLabel = project.status ? statusLabels[project.status] : "—";
  const statusClass = project.status ? statusColors[project.status] : "";
  return (
    <div className={clsx(styles.card, className)} onClick={onClick}>
      <div className={styles.infoContainer}>
        <div className={styles.imageContainer}>
          {hasImage ? (
            <img
              src={project.image!.url!}
              alt={project.name}
              className={styles.projectImage}
            />
          ) : (
            <div className={styles.iconPlaceholder}>
              <RiFolderOpenFill size={22} color={"white"} />
            </div>
          )}
        </div>

        <div className={styles.content}>
          <h3 className={styles.title} title={project.name}>
            {project.name}
          </h3>
          {project.description && (
            <p className={styles.description} title={project.description}>
              {project.description}
            </p>
          )}
        </div>
      </div>

      {disciplines.length > 0 && (
        <div className={styles.disciplinesContainer}>
          {disciplines.slice(0, 3).map((discipline) => (
            <div key={discipline.id} className={styles.disciplineTag}>
              {discipline.name}
            </div>
          ))}
          {disciplines.length > 3 && (
            <div className={styles.disciplineTag}>
              +{disciplines.length - 3}
            </div>
          )}
        </div>
      )}

      <div className={styles.statsRow}>
        <div className={styles.statItem}>
          <div className={styles.statIcon}>
            <FaFileLines size={18} color="#999" />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statNumber}>
              {project.formIds?.length ?? 0}
            </span>
            <span className={styles.statMeta}>
              {project.formIds?.length === 1 ? "form" : "forms"}
            </span>
          </div>
        </div>

        <div className={styles.statDivider} />

        <div className={styles.statItem}>
          <div className={styles.statIcon}>
            <FaClipboardCheck size={18} color="#999" />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statNumber}>{evaluationsCount}</span>
            <span className={styles.statMeta}>
              {evaluationsCount === 1 ? "avaliação" : "avaliações"}
            </span>
          </div>
        </div>
      </div>

      {project.groupMembers && project.groupMembers.length > 0 && (
        <div className={styles.groupMembersContainer}>
          <div className={styles.groupLabel}>
            <FaUsers size={16} color="#6b7280" />
            <span>Grupo</span>
          </div>
          <AvatarGroup
            members={project.groupMembers.map((member) => ({
              id: member.id,
              name: member.name,
              avatar: member.avatar ?? undefined,
            }))}
            maxVisible={4}
            size={32}
          />
        </div>
      )}

      {/* Footer */}
      <div className={styles.footer}>
        <div className={clsx(styles.statusBadge, statusClass)}>
          {statusLabel}
        </div>

        {project.totalGrade !== null && project.totalGrade !== undefined && (
          <div className={styles.gradeContainer}>
            <span className={styles.gradeLabel}>Nota</span>
            <span className={styles.gradeValue}>
              {project.totalGrade.toFixed(1)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default DefaultProjectGridCard;
