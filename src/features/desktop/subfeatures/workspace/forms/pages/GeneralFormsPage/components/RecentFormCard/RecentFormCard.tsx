import React from "react";
import clsx from "clsx";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { RecentFormCardProps } from "./types";
import styles from "./RecentFormCard.module.scss";
import { MdEditCalendar } from "react-icons/md";
import { HiClipboardDocument } from "react-icons/hi2";
import { RiFileEditFill } from "react-icons/ri";

const RecentFormCard: React.FC<RecentFormCardProps> = ({
  id,
  title,
  description,
  type = "single",
  status = "published",
  updatedAt,
  lastEditorName,
  responsesCount,
  onOpen,
}) => {
  return (
    <div
      className={styles.card}
      role="article"
      aria-labelledby={`recent-${id}`}
    >
      <div className={styles.left}>
        <div className={styles.preview}>
          <div className={styles.previewInner}>
            {/* Placeholder gráfico — pode ser trocado por mini-chart real */}
            <div className={styles.iconPlaceholder}>
              {type === "event" ? (
                <MdEditCalendar color="currentColor" size={28} />
              ) : (
                <HiClipboardDocument color="currentColor" size={28} />
              )}
            </div>
          </div>
        </div>

        <div className={styles.main}>
          <div className={styles.titleContainer}>
            <div id={`recent-${id}`} className={styles.title}>
              {title}
            </div>
            <div className={styles.desc}>
              {description || `${responsesCount ?? 0} respostas`}
            </div>
          </div>

          <div className={styles.meta}>
            <div>Editado por: {lastEditorName ?? "—"}</div>
            <div>
              Última atualização:{" "}
              {updatedAt ? formatRelativeTimeFromNow(updatedAt) : "—"}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.badges}>
          <div
            className={clsx(styles.badge, type === "event" ? styles.type : "")}
          >
            {type === "event" ? "Evento" : "Single"}
          </div>
          <div
            className={clsx(
              styles.badge,
              status === "published" ? styles.statusPublished : "",
            )}
          >
            {status === "published" ? "Publicado" : "Rascunho"}
          </div>
        </div>

        <button
          className={styles.openBtn}
          onClick={() => onOpen?.(id)}
          type="button"
          aria-label={`Abrir ${title}`}
        >
          <RiFileEditFill size={16} color="#7a0e17" />
          <span className={styles.openBtnLabel}>Abrir</span>
        </button>
      </div>
    </div>
  );
};

export default RecentFormCard;
