import React from "react";
import clsx from "clsx";
import styles from "./SkeletonMiniHorizontalCard.module.scss";
import SkeletonBox from "../../box/SkeletonBox";
import type { SkeletonMiniHorizontalCardProps } from "./types";

function toPx(v?: string | number) {
  if (v == null) return undefined;
  return typeof v === "number" ? `${v}px` : v;
}

const defaultLines = [
  { height: 12, width: "70%" },
  { height: 10, width: "50%" },
];

const SkeletonMiniHorizontalCard: React.FC<SkeletonMiniHorizontalCardProps> = ({
  minHeight = "56px",
  avatarSize = 40,
  avatarShape = "rounded",
  avatarBorderRadius,
  lines = defaultLines,
  showSideAction = true,
  sideActionSize = 26,
  className,
}) => {
  const avatarRadius =
    avatarBorderRadius !== undefined
      ? typeof avatarBorderRadius === "number"
        ? `${avatarBorderRadius}px`
        : avatarBorderRadius
      : avatarShape === "circle"
      ? "50%"
      : avatarShape === "rounded"
      ? "8px"
      : "4px";

  return (
    <div
      className={clsx(styles.container, className)}
      style={{ minHeight: toPx(minHeight) }}
    >
      <div
        className={styles.avatar}
        style={{
          width: toPx(avatarSize),
          height: toPx(avatarSize),
          borderRadius: avatarRadius,
        }}
        aria-hidden
      />

      <div className={styles.content}>
        {lines.map((ln, i) => (
          <div key={i} className={styles.lineRow}>
            <SkeletonBox
              height={toPx(ln.height ?? 10)}
              width={typeof ln.width === "number" ? toPx(ln.width) : ln.width}
            />
          </div>
        ))}
      </div>

      {showSideAction && (
        <div
          className={styles.sideAction}
          style={{ width: toPx(sideActionSize), height: toPx(sideActionSize) }}
        >
          <SkeletonBox height={toPx(sideActionSize)} width={toPx(sideActionSize)} />
        </div>
      )}
    </div>
  );
};

export default SkeletonMiniHorizontalCard;