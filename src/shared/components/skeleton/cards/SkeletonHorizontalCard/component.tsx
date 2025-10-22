import React from "react";
import clsx from "clsx";
import styles from "./SkeletonHorizontalCard.module.scss";
import SkeletonBox from "../../box/SkeletonBox";
import type { SkeletonHorizontalProps, LineSpec, SizeKey } from "./types";

const PRESET: Record<SizeKey, number> = {
  xs: 56,
  sm: 60,
  md: 64, // md = padrão
  lg: 80,
};

function resolvePx(v?: string | number) {
  if (v == null) return undefined;
  return typeof v === "number" ? `${v}px` : v;
}

const defaultLines = (): LineSpec[] => [
  { height: 16, width: "85%" },
  { height: 14, width: "65%" },
  { height: 14, width: "50%" },
];

const SkeletonHorizontalCard: React.FC<SkeletonHorizontalProps> = ({
  minHeight = "100px",
  size = "md",
  avatarShape = "circle",
  avatarBorderRadius,
  lines = defaultLines(),
  showSideAction = true,
  sideActionSize = 36,
  className,
}) => {
  // resolve tamanho do avatar em px
  const avatarPx =
    typeof size === "number" ? size : PRESET[(size as SizeKey) ?? "md"];

  // resolver border radius
  const borderRadius =
    avatarBorderRadius !== undefined
      ? typeof avatarBorderRadius === "number"
        ? `${avatarBorderRadius}px`
        : avatarBorderRadius
      : avatarShape === "circle"
      ? "50%"
      : avatarShape === "rounded"
      ? "10px"
      : "6px";

  return (
    <div
      className={clsx(styles.container, className)}
      style={{ minHeight: resolvePx(minHeight) }}
    >
      <div
        className={styles.avatar}
        style={{
          width: `${avatarPx}px`,
          height: `${avatarPx}px`,
          borderRadius,
        }}
        aria-hidden
      />

      <div className={styles.content}>
        {lines.map((ln, i) => (
          <div key={i} className={styles.lineRow}>
            <SkeletonBox
              height={resolvePx(ln.height ?? 14)}
              width={typeof ln.width === "number" ? `${ln.width}px` : ln.width}
            />
          </div>
        ))}
      </div>

      {showSideAction && (
        <div
          className={styles.sideAction}
          style={{
            width: resolvePx(sideActionSize),
            height: resolvePx(sideActionSize),
          }}
        >
          <SkeletonBox height={resolvePx(sideActionSize)} width={resolvePx(sideActionSize)} />
        </div>
      )}
    </div>
  );
};

export default SkeletonHorizontalCard;