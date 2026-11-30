import React from "react";
import { FaUser } from "react-icons/fa6";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { FormActivityLogEntry } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import MarkupText from "@shared/components/display/text/MarkupText";
import styles from "./FormActivityItem.module.scss";

interface FormActivityItemProps {
  entry: FormActivityLogEntry;
}

const FormActivityItem: React.FC<FormActivityItemProps> = ({ entry }) => {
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

export default FormActivityItem;
