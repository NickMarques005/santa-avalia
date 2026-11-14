import React from "react";
import clsx from "clsx";
import { LuInfo, LuTriangleAlert } from "react-icons/lu";
import type { EventLiveDashboardStats } from "@/features/events/types/event.live.types";
import images from "@/shared/utils/ui/images/images";
import { buildAttentionNotice, percentOf } from "../../helpers/postEventDisplay.helper";
import styles from "./PostEventAttentionBanner.module.scss";
import { FaCheck } from "react-icons/fa6";

interface PostEventAttentionBannerProps {
  dashboard: EventLiveDashboardStats;
}

const PostEventAttentionBanner: React.FC<PostEventAttentionBannerProps> = ({ dashboard }) => {
  const notice = buildAttentionNotice(dashboard);
  const Icon = notice.tone === "success" ? FaCheck : notice.tone === "neutral" ? LuInfo : LuTriangleAlert;
  const isAlert = notice.tone === "danger" || notice.tone === "warning";
  const pct = percentOf(dashboard.completedCount, dashboard.totalScheduledEvaluations);

  return (
    <section className={clsx(styles.banner, styles[notice.tone])} role="status">
      <div className={styles.media} aria-hidden="true">
        <img
          className={styles.logo}
          src={images.event_images.logo.santaavalia_event_icon_default}
          alt=""
          decoding="async"
        />
        <span className={clsx(styles.badge, isAlert && styles.badgeAlert)}>
          <Icon size={14} strokeWidth={2.5} />
        </span>
      </div>

      <div className={styles.body}>
        <span className={styles.eyebrow}>{notice.eyebrow}</span>
        <h2 className={styles.title}>{notice.title}</h2>
        <p className={styles.description}>{notice.description}</p>
      </div>

      {dashboard.totalScheduledEvaluations > 0 && (
        <div className={styles.progress}>
          <span className={styles.pctValue}>{pct}%</span>
          <span className={styles.pctLabel}>concluído</span>
          <span
            className={styles.track}
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Avaliações concluídas"
          >
            <span className={styles.fill} style={{ width: `${pct}%` }} />
          </span>
        </div>
      )}
    </section>
  );
};

export default PostEventAttentionBanner;
