import React, { useState } from "react";
import { FaRegFolderOpen } from "react-icons/fa6";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import HoverRevealWrapper from "@/shared/components/composition/wrapper/HoverRevealWrapper";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { getProjectStatusBadge } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditProjectResourcePage/constants/projectStatusBadge.config";
import { ProjectGroupMember, ProjectStatus } from "@/shared/types/project/project.types";
import styles from "./ProjectPillCard.module.scss";

// Vermelho da própria variante "danger" do badge — fixado aqui de propósito
// (não a variante calculada) porque as cores pastel de status não combinam
// com o card; ver EventResourceStatusBadge.module.scss.
const STATUS_BADGE_CUSTOM_COLOR = "#d50000";

export interface ProjectPillCardProps {
  name: string;
  avatarUrl?: string;
  isScheduled?: boolean;
  status?: ProjectStatus;
  isPublished: boolean;
  groupMembers?: ProjectGroupMember[];
  memberCount?: number;
  onClick?: () => void;
  // Ações do dropdown ficam a cargo de quem usa o card (ver
  // disciplineLinkedProjectPillActions.ts / formLinkedProjectPillActions.ts)
  // — o card só renderiza o que recebe.
  actions?: ActionDropdownOption<string>[];
  onSelectAction?: (value: string) => void;
}

const ProjectPillCard: React.FC<ProjectPillCardProps> = ({
  name,
  avatarUrl,
  isScheduled,
  status,
  isPublished,
  groupMembers,
  memberCount,
  onClick,
  actions = [],
  onSelectAction,
}) => {
  const [actionsMenuOpen, setActionsMenuOpen] = useState(false);
  const badge = getProjectStatusBadge({ isPublished, isScheduled, status });

  const avatarMembers = groupMembers?.map((m) => ({
    id: m.id,
    name: m.name,
    avatar: m.avatar ?? undefined,
  }));

  return (
    <HoverRevealWrapper
      className={styles.card}
      visible={actionsMenuOpen}
      reveal={
        actions.length > 0 && (
          <ActionDropdown
            iconOnly
            buttonVariant="filled"
            buttonScheme="white"
            buttonSize="xs"
            showChevron={false}
            actions={actions}
            onSelect={onSelectAction ?? (() => {})}
            onOpenChange={setActionsMenuOpen}
            dropdownMaxWidth={280}
            ariaLabel={`Ações de ${name}`}
          />
        )
      }
    >
      <div onClick={onClick} role="button" tabIndex={0} className={styles.cardBody}>
        <div className={styles.cover}>
          {avatarUrl && (
            <div
              className={styles.coverImage}
              style={{ backgroundImage: `url(${avatarUrl})` }}
            />
          )}

          <div className={styles.coverTop}>
            <EventResourceStatusBadge
              label={badge.label}
              variant={badge.variant}
              icon={badge.icon}
              customColor={STATUS_BADGE_CUSTOM_COLOR}
            />
          </div>

          <AvatarWrap
            src={avatarUrl}
            alt={name}
            icon={FaRegFolderOpen}
            shape="rounded"
            size={44}
            className={styles.avatar}
          />
        </div>

        <div className={styles.body}>
          <h2 className={styles.name}>{name}</h2>
          <AvatarGroup
            members={avatarMembers}
            count={avatarMembers ? undefined : memberCount}
            maxVisible={3}
            size={25}
            singleMemberLabel="membro"
            multipleMembersLabel="membros"
            noMembersLabel="Sem membros"
          />
        </div>
      </div>
    </HoverRevealWrapper>
  );
};

export default ProjectPillCard;
