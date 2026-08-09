import React from "react";
import clsx from "clsx";
import { TbCube } from "react-icons/tb";
import styles from "./RecentlyUsedTemplateCard.module.scss";
import { RecentlyUsedTemplateCardProps } from "./types";
import {
  resolveTemplateAvatar,
  resolveTemplateMeta,
  resolveTemplateTitle,
} from "../../helpers/resolveTemplateContent.helpers";

const RecentlyUsedTemplateCard: React.FC<RecentlyUsedTemplateCardProps> = ({
  item,
  onOpen,
  className,
}) => {
  const { imageUrl, FallbackIcon } = resolveTemplateAvatar(item);
  const title = resolveTemplateTitle(item);
  const meta = resolveTemplateMeta(item);

  return (
    <div
      className={clsx(styles.card, className)}
      onClick={() => onOpen?.(item)}
      role="button"
      tabIndex={0}
      aria-label={title}
    >
      <div className={styles.avatarWrap}>
        {imageUrl ? (
          <img src={imageUrl} alt="" className={styles.avatarImg} />
        ) : (
          <div className={styles.avatarFallback}>
            <FallbackIcon size={20} />
          </div>
        )}

        <span className={styles.badge}>
          <TbCube size={11} className={styles.badgeIcon} />
        </span>
      </div>

      <div className={styles.body}>
        <h4 className={styles.title} title={title}>
          {title}
        </h4>
        <p className={styles.meta}>{meta}</p>
      </div>
    </div>
  );
};

export default RecentlyUsedTemplateCard;
