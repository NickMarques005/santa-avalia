import React from "react";
import styles from "./ActivityAvatar.module.scss";
import { ActivityAvatarProps } from "./types";
import { getActivityIconInfo } from "@/features/activities/constants/activity.map.icons";
import { resolveActivityAvatar } from "@/features/activities/constants/activity-avatar.helpers";
import { getInitials } from "@/shared/utils/string/getInitials";

// Foto do autor → iniciais → ícone da entidade (atividades do sistema, sem autor).
const ActivityAvatar: React.FC<ActivityAvatarProps> = ({ activity }) => {
  const avatar = resolveActivityAvatar(activity);

  if (avatar.kind === "actor") {
    return avatar.avatarUrl ? (
      <img src={avatar.avatarUrl} alt="" className={styles.photo} />
    ) : (
      <span className={styles.initials} aria-hidden="true">
        {getInitials(avatar.name)}
      </span>
    );
  }

  const { icon: EntityIcon, color } = getActivityIconInfo(activity.entity?.type);

  return (
    <span
      className={styles.entityIcon}
      style={{ color, background: `color-mix(in srgb, ${color} 14%, #ffffff)` }}
      aria-hidden="true"
    >
      <EntityIcon size={20} />
    </span>
  );
};

export default ActivityAvatar;
