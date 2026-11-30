import React from "react";
import { FaUser } from "react-icons/fa6";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { ProjectActivityLogEntry } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import MarkupText from "@shared/components/display/text/MarkupText";
import styles from "./ProjectActivityItem.module.scss";

interface ProjectActivityItemProps {
  entry: ProjectActivityLogEntry;
}

const ProjectActivityItem: React.FC<ProjectActivityItemProps> = ({ entry }) => {
  return (
    <div className={styles.card}>
      <AvatarWrap
        src={entry.actorAvatarUrl}
        alt={entry.actorName ?? "Sistema"}
        icon={FaUser}
        shape="circle"
        size={30}
      />
      <div className={styles.content}>
        <span className={styles.message}><MarkupText message={entry.message} /></span>
        <span className={styles.meta}>
          {entry.actorName && <>{entry.actorName} · </>}
          {formatRelativeTimeFromNow(entry.createdAt)}
        </span>
      </div>
    </div>
  );
};

export default ProjectActivityItem;
