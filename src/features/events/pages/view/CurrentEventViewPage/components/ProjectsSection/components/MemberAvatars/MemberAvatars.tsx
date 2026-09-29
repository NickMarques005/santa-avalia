import React from "react";
import { LuUsers } from "react-icons/lu";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import type { CompactProjectViewItemData } from "@/features/projects/types/project.item.types";
import styles from "./MemberAvatars.module.scss";
import clsx from "clsx";

export interface MemberAvatarsProps {
  project: CompactProjectViewItemData;
  size?: number;
  maxVisible?: number;
  avatarVariant?: "light" | "dark" | "neutral";
  labelVariant?: "light" | "dark" | "neutral";
}

const MemberAvatars: React.FC<MemberAvatarsProps> = ({
  project,
  size = 24,
  maxVisible = 3,
  avatarVariant = "neutral",
  labelVariant = "dark",
}) => {
  const members = project.groupMembers ?? [];
  const total = project.membersCount ?? members.length;

  if (total === 0) return null;

  return (
    <div className={styles.membersRow}>
      <AvatarGroup
        members={members.map((m) => ({ id: m.id, name: m.name, avatar: m.avatar ?? undefined }))}
        count={total}
        variant={avatarVariant}
        size={size}
        maxVisible={maxVisible}
        hasLabel={false}
      />
      <span className={clsx(styles.membersLabel, styles[`variant-${labelVariant}`])}>
        <LuUsers size={12} />
        {total === 1 ? "1 membro" : `${total} membros`}
      </span>
    </div>
  );
};

export default MemberAvatars;
