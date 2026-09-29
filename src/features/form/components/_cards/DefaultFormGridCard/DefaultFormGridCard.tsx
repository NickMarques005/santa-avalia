import React from "react";
import clsx from "clsx";
import TextBadge from "@/shared/components/primitives/badge/TextBadge";
import styles from "./DefaultFormGridCard.module.scss";
import { DefaultFormGridCardProps } from "./types";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { formStatusLabelMap } from "@/features/form/constants/form-status.map.labels";
import { PiClipboardTextBold } from "react-icons/pi";
import { FaEllipsisVertical } from "react-icons/fa6";

const DefaultFormGridCard: React.FC<DefaultFormGridCardProps> = ({
  form,
  className,
  onToggleMenu,
}) => {
  const statusLabel = formStatusLabelMap[form.status] ?? form.status;

  return (
    <article
      className={clsx(
        styles.card,
        className,
        form.status === "draft" && styles.draft,
      )}
      aria-roledescription="card"
    >
      <div className={styles.preview}>
        {form.formSnapshotUrl ? (
          <img
            src={form.formSnapshotUrl}
            alt={form.title}
            className={styles.previewImage}
          />
        ) : (
          <div className={styles.previewInner}>
            <span className={styles.previewLabel}>Pré-visualização</span>
          </div>
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.rowTop}>
          <div className={styles.iconAndTitle}>
            <div className={styles.iconContainer}>
              <PiClipboardTextBold size={22} color="#fff" />
            </div>
            <div className={styles.titleBlock}>
              <h3 className={styles.title} title={form.title}>
                {form.title}
              </h3>
              <div className={styles.subtitle}>
                <TextBadge
                  text={statusLabel}
                  className={clsx(
                    styles.statusBadge,
                    form.status === "draft"
                      ? styles.badgeDraft
                      : styles.badgePublished,
                  )}
                />
              </div>
            </div>
          </div>

          <div className={styles.actions}>
            <button
              className={styles.optionsButton}
              aria-label="Opções do formulário"
              onClick={onToggleMenu}
              type="button"
            >
              <FaEllipsisVertical size={16} color="#6b7280" />
            </button>
          </div>
        </div>

        <div className={styles.rowBottom}>
          <div className={styles.meta}>
            {form.updatedAt && (
              <div className={styles.metaRow}>
                <span className={styles.metaLabel}>Última atualização:</span>
                <span className={styles.metaValue}>
                  {formatRelativeTimeFromNow(form.updatedAt)}
                </span>
              </div>
            )}
            <div className={styles.description} title={form.description}>
              {form.description || "Sem descrição"}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default DefaultFormGridCard;
