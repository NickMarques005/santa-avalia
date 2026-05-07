import { FC } from "react";
import styles from "./SkeletonAvatarRow.module.scss";
import SkeletonCircle from "../../circle/SkeletonCircle";
import SkeletonBox from "../../box/SkeletonBox";
import SkeletonTextBlock from "../../text/SkeletonTextBlock";

interface LineSpec {
  width?: string | number;
  height?: string | number;
}

interface SkeletonAvatarRowProps {
  avatarSize?: number | string;
  avatarShape?: "circle" | "rounded" | "square";
  avatarRadius?: string | number;
  lines?: number | LineSpec[];
  lineHeight?: string | number;
  showSideAction?: boolean;
  sideActionSize?: number | string;
  padding?: string;
  className?: string;
  style?: React.CSSProperties;
}

const toPx = (v?: string | number) =>
  v == null ? undefined : typeof v === "number" ? `${v}px` : v;

const SHAPE_RADIUS: Record<string, string> = {
  circle: "50%",
  rounded: "10px",
  square: "4px",
};

const SkeletonAvatarRow: FC<SkeletonAvatarRowProps> = ({
  avatarSize = 44,
  avatarShape = "circle",
  avatarRadius,
  lines = 2,
  lineHeight = "13px",
  showSideAction = false,
  sideActionSize = 32,
  padding,
  className,
  style,
}) => {
  const radius =
    avatarRadius !== undefined
      ? toPx(avatarRadius)!
      : SHAPE_RADIUS[avatarShape] ?? "50%";

  return (
    <div
      className={`${styles.row}${className ? ` ${className}` : ""}`}
      style={{ padding, ...style }}
      aria-hidden
    >
      {/* Avatar */}
      <SkeletonCircle
        size={avatarSize}
        style={{ borderRadius: radius, flexShrink: 0 }}
      />

      {/* Linhas de texto */}
      <div className={styles.content}>
        <SkeletonTextBlock lines={lines} lineHeight={lineHeight} gap="6px" />
      </div>

      {/* Ação lateral */}
      {showSideAction && (
        <div className={styles.sideAction}>
          <SkeletonBox
            width={sideActionSize}
            height={sideActionSize}
            radius="8px"
          />
        </div>
      )}
    </div>
  );
};

export default SkeletonAvatarRow;