import React from "react";
import clsx from "clsx";
import TextBadge from "@/shared/components/primitives/badge/TextBadge";
import styles from "./MobileMyFormsListCard.module.scss";
import { MobileMyFormsListCardProps } from "./types";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { LuClipboard, LuEllipsisVertical } from "react-icons/lu";
import { TbEdit } from "react-icons/tb";

const statusLabelMap: Record<string, string> = {
  draft: "Rascunho",
  published: "Publicado",
};

const MobileMyFormsListCard: React.FC<MobileMyFormsListCardProps> = ({
  form,
  className,
  onToggleMenu,
}) => {
  const statusLabel = statusLabelMap[form.status] ?? form.status;
  return (
    <div
      className={clsx(
        styles.card,
        className,
        form.status === "draft" && styles.draft,
      )}
    >
      <div className={styles.topRow}>
        <div className={styles.iconContainer}>
          <LuClipboard size={20} color="#fff" />
        </div>

        <div className={styles.titleStatusWrapper}>
          <h3 className={styles.title} title={form.title}>
            {form.title}
          </h3>

          <div className={styles.subtitleRow}>
            <TextBadge
              text={statusLabel}
              className={clsx(
                styles.statusBadge,
                form.status === "draft"
                  ? styles.badgeDraft
                  : styles.badgePublished,
              )}
            />
            {form.updatedAt && (
              <div className={styles.updateContainer}>
                <TbEdit size={16} color="#6b7280" />
                <span className={styles.updatedAt}>
                  {formatRelativeTimeFromNow(form.updatedAt)}
                </span>
              </div>
            )}
          </div>
        </div>

        <button
          className={styles.optionsButton}
          aria-label="Opções"
          onClick={onToggleMenu}
          type="button"
        >
          <LuEllipsisVertical size={18} color="#999" />
        </button>
      </div>

      {form.description && (
        <div className={styles.description} title={form.description}>
          {form.description}
        </div>
      )}
    </div>
  );
};

export default MobileMyFormsListCard;
