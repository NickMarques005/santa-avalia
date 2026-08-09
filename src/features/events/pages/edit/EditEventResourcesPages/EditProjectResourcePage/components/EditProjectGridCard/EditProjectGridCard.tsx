import React from "react";
import clsx from "clsx";
import { LuPaperclip, LuClock, LuGraduationCap, LuSend } from "react-icons/lu";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { EditProjectItem } from "@/features/events/types/edit/project/edit-project.types";
import { formatCompactRelativeTime } from "@/shared/utils/date/formatDate";
import {
  getProjectItemActions,
  handleProjectItemAction,
  ProjectItemActionHandlers,
} from "../../constants/projectItem.actions";
import styles from "./EditProjectGridCard.module.scss";
import {
  getProjectPhaseBadge,
  getProjectPublishBadge,
} from "../../constants/projectStatusBadge.config";
import { FaRegFolderOpen } from "react-icons/fa6";
import { getProjectPresentationLabel } from "@/features/events/helpers/getProjectPresentationLabel";

interface EditProjectGridCardProps extends ProjectItemActionHandlers {
  project: EditProjectItem;
  onOpen?: (project: EditProjectItem) => void;
}

const EditProjectGridCard: React.FC<EditProjectGridCardProps> = ({
  project,
  onOpen,
  ...handlers
}) => {
  const publishBadge = getProjectPublishBadge(project.isPublished);
  const phaseBadge = getProjectPhaseBadge(project);
  const tag = project.compactDisciplines?.[0]?.name;
  const presentationLabel = getProjectPresentationLabel(project);

  const avatarMembers = project.groupMembers.map((m) => ({
    id: m.id,
    name: m.name,
    avatar: m.avatar ?? undefined,
  }));

  return (
    <div
      className={styles.card}
      onClick={() => onOpen?.(project)}
      role="button"
      tabIndex={0}
    >
      <div className={styles.coverWrap}>
        <div
          className={clsx(
            styles.cover,
            !project.avatarUrl && styles.coverFallback,
          )}
        >
          {project.avatarUrl ? (
            <img src={project.avatarUrl} alt={project.name} />
          ) : (
            <FaRegFolderOpen size={32} color="rgba(255,255,255,0.85)" />
          )}
        </div>

        <div className={styles.actionWrap} onClick={(e) => e.stopPropagation()}>
          <ActionDropdown
            iconOnly
            buttonVariant="filled"
            buttonScheme="white"
            buttonSize="sm"
            iconSize={18}
            showChevron={false}
            actions={getProjectItemActions(project)}
            onSelect={(value) =>
              handleProjectItemAction(value, project, handlers)
            }
            ariaLabel={`Ações de ${project.name}`}
          />
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.contentWrap}>
          <div className={styles.badges}>
            <EventResourceStatusBadge
              label={publishBadge.label}
              variant={publishBadge.variant}
            />
            {phaseBadge && (
              <EventResourceStatusBadge
                label={phaseBadge.label}
                variant={phaseBadge.variant}
              />
            )}
            {tag && <span className={styles.tagBadge}>{tag}</span>}
            {project.avgGrade != null && (
              <span className={styles.gradeBadge}>
                {project.avgGrade.toFixed(1)}
              </span>
            )}
          </div>

          <h3 className={styles.title}>{project.name}</h3>
          {project.description && (
            <p className={styles.description}>{project.description}</p>
          )}

          {presentationLabel && (
            <span className={styles.presentationInfo}>
              <LuClock size={13} />
              {presentationLabel}
            </span>
          )}
        </div>

        <div className={styles.footerWrap}>
          <BaseDivider margin="0" />

          <div className={styles.footer}>
            <AvatarGroup
              members={avatarMembers}
              maxVisible={3}
              size={26}
              hasLabel={false}
            />

            <div className={styles.footerMeta}>
              {project.submissionDate && (
                <span className={styles.metaItem}>
                  <LuSend size={13} />{" "}
                  {formatCompactRelativeTime(project.submissionDate)}
                </span>
              )}
              {!!project.disciplineCount && project.disciplineCount > 1 && (
                <span className={styles.metaItem}>
                  <LuGraduationCap size={15} /> {project.disciplineCount}
                </span>
              )}
              {!!project.attachmentsCount && (
                <span className={styles.metaItem}>
                  <LuPaperclip size={15} /> {project.attachmentsCount}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProjectGridCard;
