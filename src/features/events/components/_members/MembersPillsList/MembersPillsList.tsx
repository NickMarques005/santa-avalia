import React from "react";
import styles from "./MembersPillsList.module.scss";
import { MembersPillsListProps } from "./types";
import { useUser } from "@/app/contexts/global/user/UserContext";
import MemberManagementCard from "@/features/user/components/_cards/MemberManagementCard";

const MembersPillsList: React.FC<MembersPillsListProps> = ({
  members = [],
  onRemove,
  onAssignAsOrganizer,
  selectionMode = false,
  selectedIds,
  onToggleSelect,
}) => {
  const { user: currentUser } = useUser();
  const currentUserId = currentUser?.id ?? undefined;

  if (!members.length) {
    return <div className={styles.empty}>Nenhum membro adicionado.</div>;
  }

  return (
    <div className={styles.listWrapper} role="list">
      {members.map((m) => (
        <MemberManagementCard
          key={m.id}
          user={m}
          removable={!!onRemove && m.id !== currentUserId}
          onRemove={onRemove}
          onAssignAsOrganizer={onAssignAsOrganizer}
          showRole
          isOrganizer={false}
          currentUserId={currentUserId}
          organizerCount={0}
          allowAssign={true}
          selectionMode={selectionMode}
          selected={selectedIds?.has(m.id) ?? false}
          onToggleSelect={onToggleSelect}
        />
      ))}
    </div>
  );
};

export default React.memo(MembersPillsList);
