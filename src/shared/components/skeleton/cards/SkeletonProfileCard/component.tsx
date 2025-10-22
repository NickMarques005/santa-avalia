import{ FC } from "react";
import styles from "./SkeletonProfileCard.module.scss";
import SkeletonBox from "../../box/SkeletonBox";
import { SkeletonProfileCardProps } from "./types";
import clsx from "clsx";

export const SkeletonProfileCard: FC<SkeletonProfileCardProps> = ({
  variant = "horizontal",
  cardHeight = "100%",
  avatarSize = "56px",
  titleWidth = "140px",
  subtitleWidth = "100px",
  style,
}) => {
  if (variant === "vertical") {
    return (
      <div
        className={clsx(styles.card, styles.cardVertical)}
        style={{ height: cardHeight, boxSizing: "border-box", ...style }}
      >
        <SkeletonBox width="100%" height={avatarSize} radius="8px" />
        <div className={styles.details}>
          <SkeletonBox width={titleWidth} height="20px" />
          <SkeletonBox width={subtitleWidth} height="14px" />
        </div>
      </div>
    );
  }

  return (
    <div
      className={clsx(styles.card, styles.cardHorizontal)}
      style={{ height: cardHeight, boxSizing: "border-box", ...style }}
    >
      <SkeletonBox width={avatarSize} height={avatarSize} radius="50%" />
      <div className={styles.details}>
        <SkeletonBox width={titleWidth} height="18px" />
        <SkeletonBox width={subtitleWidth} height="12px" />
      </div>
    </div>
  );
};

export default SkeletonProfileCard;