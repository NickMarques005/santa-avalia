import React from "react";
import styles from "./MembersPillsList.module.scss";
import { MembersPillsListProps } from "./types";
import MemberCardForEventCreation from "../MemberCardForEventCreation";
import { useUser } from "@/app/contexts/global/user/UserContext";

const MembersPillsList: React.FC<MembersPillsListProps> = ({
  members = [],
  onRemove,
  onAssignAsOrganizer,
}) => {
  const { user: currentUser } = useUser();
  const currentUserId = currentUser?.id ?? undefined;

  if (!members.length) {
    return <div className={styles.empty}>Nenhum membro adicionado.</div>;
  }

  return (
    <div className={styles.listWrapper} role="list">
      {members.map((m) => (
        <MemberCardForEventCreation
          key={m.id}
          user={m}
          removable={!!onRemove && m.id !== currentUserId} // não permite remover o self
          onRemove={onRemove}
          onAssignAsOrganizer={onAssignAsOrganizer}
          showRole
          isOrganizer={false}
          currentUserId={currentUserId}
          organizerCount={0} // aqui não sabemos a contagem de owners; se quiser, passe via props
          allowAssign={true}
        />
      ))}
    </div>
  );
};

export default React.memo(MembersPillsList);
