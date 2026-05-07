import React from "react";
import styles from "./EventMemberPillsList.module.scss";
import DefaultEventMemberCard from "@/shared/components/display/card/user/DefaultEventMemberCard";
import { EventMemberPillsListProps } from "./types";

const EventMemberPillsList: React.FC<EventMemberPillsListProps> = ({
  members = [],
  onViewProfile,
  className,
  style,
  maxHeight,
  emptyMessage = "Nenhum membro encontrado.",
}) => {
  if (!members.length) {
    return <div className={styles.empty}>{emptyMessage}</div>;
  }

  const containerStyle: React.CSSProperties = {
    ...style,
    ...(maxHeight && { maxHeight }),
  };

  return (
    <div
      className={`${styles.listWrapper} ${className || ""}`}
      style={containerStyle}
      role="list"
    >
      {members.map((m) => (
        <DefaultEventMemberCard
          key={m.id}
          user={m}
          isOrganizer={m.isOrganizer}
          onViewProfile={onViewProfile}
          showRole
        />
      ))}
    </div>
  );
};

export default React.memo(EventMemberPillsList);
