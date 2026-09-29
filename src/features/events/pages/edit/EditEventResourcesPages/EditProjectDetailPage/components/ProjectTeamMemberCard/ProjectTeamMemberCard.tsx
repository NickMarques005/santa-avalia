import React from "react";
import clsx from "clsx";
import { FaUser } from "react-icons/fa6";
import { LuCrown } from "react-icons/lu";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import { ProjectGroupMember } from "@/features/projects/types/project.types";
import styles from "./ProjectTeamMemberCard.module.scss";

interface ProjectTeamMemberCardProps {
  member: ProjectGroupMember;
  // presente quando o card é clicável (abre o painel de edição do membro)
  onClick?: () => void;
  selected?: boolean;
}

const ProjectTeamMemberCard: React.FC<ProjectTeamMemberCardProps> = ({
  member,
  onClick,
  selected = false,
}) => {
  const subInfo = member.ra ? `RA ${member.ra}` : member.email;

  return (
    <div
      className={clsx(
        styles.card,
        onClick && styles.clickable,
        selected && styles.selected,
      )}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <AvatarWrap
        src={member.avatar}
        alt={member.name}
        icon={FaUser}
        shape="circle"
        size={36}
      />
      <div className={styles.contentContainer}>
        <div className={styles.info}>
          <span className={styles.name}>{member.name}</span>
          {subInfo && <span className={styles.subInfo}>{subInfo}</span>}
        </div>
        <div className={styles.tagContainer}>
          {member.isLeader && (
            <span className={styles.leaderTag}>
              <LuCrown size={14} />
              Líder
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectTeamMemberCard;
