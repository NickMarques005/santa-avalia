import React from "react";
import clsx from "clsx";
import { LuPencilLine, LuFileText } from "react-icons/lu";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { getViewOnlyFormItemActions } from "@/features/form/constants/formItem.actions";
import styles from "./RecentFormMiniCard.module.scss";
import { RecentFormItemData } from "@/features/form/types/form.item.types";
import {
  FORM_STATUS_LABEL,
  FORM_STATUS_VARIANT,
  FORM_STATUS_ICON,
} from "@/features/form/constants/formOverview.constants";

interface RecentFormMiniCardProps {
  item: RecentFormItemData;
  isOwner: boolean;
  onOpen?: (item: RecentFormItemData) => void;
  onSelectAction?: (value: string, item: RecentFormItemData) => void;
}

const RecentFormMiniCard: React.FC<RecentFormMiniCardProps> = ({
  item,
  isOwner,
  onOpen,
  onSelectAction,
}) => {
  const statusLabel = FORM_STATUS_LABEL[item.status] ?? item.status;
  const statusVariant = FORM_STATUS_VARIANT[item.status] ?? "neutral";
  const statusIcon = FORM_STATUS_ICON[item.status];
  const isProjectForm = item.type === "event";
  const isDraft = item.status === "draft";

  return (
    <div
      className={clsx(styles.card, isDraft && styles.cardDraft, !isOwner && styles.cardViewOnly)}
      onClick={isOwner ? () => onOpen?.(item) : undefined}
      role={isOwner ? "button" : undefined}
      tabIndex={isOwner ? 0 : undefined}
    >
      <div className={styles.coverWrap}>
        {item.formSnapshotUrl ? (
          <img src={item.formSnapshotUrl} alt="" className={styles.coverImg} />
        ) : (
          <div className={clsx(styles.coverFallback)}>
            <LuFileText size={40} className={styles.coverFallbackIcon} />
          </div>
        )}

        {isOwner ? (
          <div className={clsx(styles.iconWrap, isDraft && styles.iconWrapDraft)}>
            <LuPencilLine size={20} className={styles.iconWrapIcon} />
          </div>
        ) : (
          <div className={styles.actionWrap} onClick={(e) => e.stopPropagation()}>
            <ActionDropdown
              iconOnly
              buttonVariant="glass"
              buttonScheme="white"
              buttonSize="sm"
              iconSize={16}
              showChevron={false}
              actions={getViewOnlyFormItemActions()}
              onSelect={(value) => onSelectAction?.(value, item)}
              ariaLabel={`Ações de ${item.title}`}
            />
          </div>
        )}
      </div>

      <div className={styles.body}>
        <EventResourceStatusBadge label={statusLabel} variant={statusVariant} icon={statusIcon} />
        <h4 className={styles.title}>{item.title}</h4>
        <p className={styles.meta}>
          {isProjectForm ? item.eventName : "Individual"} ·{" "}
          {formatRelativeTimeFromNow(item.lastEditedAt)}
        </p>
      </div>
    </div>
  );
};

export default RecentFormMiniCard;
