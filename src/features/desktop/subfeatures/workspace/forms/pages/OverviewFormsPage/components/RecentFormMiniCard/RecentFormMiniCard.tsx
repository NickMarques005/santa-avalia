import React from "react";
import clsx from "clsx";
import { LuPencilLine, LuFileText } from "react-icons/lu";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import styles from "./RecentFormMiniCard.module.scss";
import {
  FormOverviewItem,
  isProjectFormItem,
} from "@/features/form/types/form.item.types";
import {
  FORM_STATUS_LABEL,
  FORM_STATUS_VARIANT,
} from "@/features/form/constants/formOverview.constants";

interface RecentFormMiniCardProps {
  item: FormOverviewItem;
  onOpen?: (item: FormOverviewItem) => void;
}

const RecentFormMiniCard: React.FC<RecentFormMiniCardProps> = ({
  item,
  onOpen,
}) => {
  const statusLabel = FORM_STATUS_LABEL[item.status] ?? item.status;
  const statusVariant = FORM_STATUS_VARIANT[item.status] ?? "neutral";
  const isProjectForm = isProjectFormItem(item);
  const isDraft = item.status === "draft";

  return (
    <button
      type="button"
      className={clsx(styles.card, isDraft && styles.cardDraft)}
      onClick={() => onOpen?.(item)}
    >
      <div className={styles.coverWrap}>
        {item.formSnapshotUrl ? (
          <img src={item.formSnapshotUrl} alt="" className={styles.coverImg} />
        ) : (
          <div className={clsx(styles.coverFallback)}>
            <LuFileText size={40} className={styles.coverFallbackIcon} />
          </div>
        )}

        <div className={clsx(styles.iconWrap, isDraft && styles.iconWrapDraft)}>
          <LuPencilLine size={20} className={styles.iconWrapIcon} />
        </div>
      </div>

      <div className={styles.body}>
        <EventResourceStatusBadge label={statusLabel} variant={statusVariant} />
        <h4 className={styles.title}>{item.title}</h4>
        <p className={styles.meta}>
          {isProjectForm ? item.eventName : "Individual"} ·{" "}
          {formatRelativeTimeFromNow(item.updatedAt)}
        </p>
      </div>
    </button>
  );
};

export default RecentFormMiniCard;
