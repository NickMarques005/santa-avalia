import React, { useState } from "react";
import clsx from "clsx";
import {
  LuPaperclip,
  LuClock,
  LuGraduationCap,
  LuSend,
  LuTriangleAlert,
} from "react-icons/lu";
import HoverManyInfoIconWrap from "@/shared/components/primitives/icon/HoverManyInfoIconWrap";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import HoverRevealWrapper from "@/shared/components/composition/wrapper/HoverRevealWrapper";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import PresenceFloatingWrapper from "@/shared/components/collaboration/PresenceFloatingWrapper";
import { useResourcesCollaboration } from "@/features/events/subfeatures/edit/contexts/ResourcesCollaborationContext";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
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
  canManageResources?: boolean;
}

const EditProjectGridCard: React.FC<EditProjectGridCardProps> = ({
  project,
  onOpen,
  canManageResources,
  ...handlers
}) => {
  const publishBadge = getProjectPublishBadge(project.isPublished);
  const phaseBadge = getProjectPhaseBadge(project);
  const tag = project.compactDisciplines?.[0]?.name;
  const presentationLabel = getProjectPresentationLabel(project);
  const hasAvatar = project.avatarUrl;
  const [actionsMenuOpen, setActionsMenuOpen] = useState(false);
  const { currentEvent } = useCurrentEditEvent();

  const avatarMembers = project.groupMembers.map((m) => ({
    id: m.id,
    name: m.name,
    avatar: m.avatar ?? undefined,
  }));

  const { entriesByObject } = useResourcesCollaboration();
  const presenceEntries = entriesByObject.get(project.id) ?? [];

  return (
    <PresenceFloatingWrapper entries={presenceEntries}>
      <div
        className={styles.card}
        data-hover-reveal-root
        onClick={() => onOpen?.(project)}
        role="button"
        tabIndex={0}
      >
      <HoverRevealWrapper
        className={styles.coverWrap}
        visible={actionsMenuOpen}
        reveal={
          <ActionDropdown
            iconOnly
            buttonVariant={"filled"}
            buttonScheme={"white"}
            buttonSize="sm"
            iconSize={18}
            showChevron={false}
            actions={getProjectItemActions(project, !!canManageResources, currentEvent?.event?.status)}
            onSelect={(value) =>
              handleProjectItemAction(value, project, handlers)
            }
            onOpenChange={setActionsMenuOpen}
            dropdownMaxWidth={300}
            ariaLabel={`Ações de ${project.name}`}
          />
        }
      >
        <div
          className={clsx(
            styles.cover,
            !hasAvatar && styles.coverFallback,
          )}
        >
          {hasAvatar ? (
            <img src={project.avatarUrl} alt={project.name} />
          ) : (
            <FaRegFolderOpen size={32} />
          )}
        </div>
      </HoverRevealWrapper>

      <div className={styles.body}>
        <div className={styles.contentWrap}>
          <div className={styles.badges}>
            <EventResourceStatusBadge
              label={publishBadge.label}
              variant={publishBadge.variant}
              icon={publishBadge.icon}
            />
            {phaseBadge && (
              <EventResourceStatusBadge
                label={phaseBadge.label}
                variant={phaseBadge.variant}
                icon={phaseBadge.icon}
              />
            )}
            {tag && <span className={styles.tagBadge}>{tag}</span>}
            {project.avgGrade != null && (
              <span className={styles.gradeBadge}>
                {project.avgGrade.toFixed(1)}
              </span>
            )}
          </div>

          <div className={styles.titleRow}>
            <h3 className={styles.title}>{project.name}</h3>
            {!!project.attentionMessages?.length && (
              <div onClick={(e) => e.stopPropagation()}>
                <HoverManyInfoIconWrap
                  icon={LuTriangleAlert}
                  scheme="warning"
                  size="sm"
                  title="Em atenção"
                  messages={project.attentionMessages}
                  ariaLabel={`${project.name} está em atenção`}
                />
              </div>
            )}
          </div>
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
    </PresenceFloatingWrapper>
  );
};

export default EditProjectGridCard;
