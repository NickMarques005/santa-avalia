import React from "react";
import clsx from "clsx";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { RecentFormCardProps } from "./types";
import styles from "./RecentFormCard.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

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
  const { isMobileLargeDown } = useResponsive();

  return (
    <div className={styles.card} role="article" aria-labelledby={`recent-${id}`}>
      <div className={styles.left}>
        <div className={styles.preview}>
          <div className={styles.previewInner}>
            {/* Placeholder gráfico — pode ser trocado por mini-chart real */}
            <div className={styles.iconPlaceholder}>
              <BaseIcon
                name={type === "event" ? "MdEditCalendar" : "HiClipboard"}
                size={isMobileLargeDown ? 24 : 32}
                color="#FFF"
              />
            </div>
          </div>

        </div>

        <div className={styles.main}>
          <div className={styles.titleContainer}>
            <div id={`recent-${id}`} className={styles.title}>{title}</div>
            <div className={styles.desc}>{description || `${responsesCount ?? 0} respostas`}</div>
          </div>

          <div className={styles.meta}>
            <div>Editado por: {lastEditorName ?? "—"}</div>
            <div>Última atualização: {updatedAt ? formatRelativeTimeFromNow(updatedAt) : "—"}</div>
          </div>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.badges}>
          <div className={clsx(styles.badge, type === "event" ? styles.type : "")}>
            {type === "event" ? "Evento" : "Single"}
          </div>
          <div className={clsx(styles.badge, status === "published" ? styles.statusPublished : "")}>
            {status === "published" ? "Publicado" : "Rascunho"}
          </div>
        </div>

        <button
          className={styles.openBtn}
          onClick={() => onOpen?.(id)}
          type="button"
          aria-label={`Abrir ${title}`}
        >
          <BaseIcon name="RiFileEditFill" size={16} color="#7a0e17" />
          <span className={styles.openBtnLabel}>Abrir</span>
        </button>
      </div>
    </div>
  );
};

export default RecentFormCard;
