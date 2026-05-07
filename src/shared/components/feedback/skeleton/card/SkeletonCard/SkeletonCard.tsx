import { FC, ReactNode } from "react";
import styles from "./SkeletonCard.module.scss";
import SkeletonBox from "../../box/SkeletonBox";
import SkeletonBadge from "../../badge/SkeletonBadge";

interface SkeletonCardProps {
  children: ReactNode;
  /** Aplica padding interno ao card inteiro */
  padded?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

interface SkeletonCardHeaderProps {
  /** Largura da linha de título */
  titleWidth?: string | number;
  /** Exibe badge no canto direito */
  showBadge?: boolean;
  badgeWidth?: string | number;
}

interface SkeletonCardBodyProps {
  children: ReactNode;
  flexDirection?: "column" | "row";
  gap?: string;
  className?: string;
}

const toPx = (v?: string | number) =>
  v == null ? undefined : typeof v === "number" ? `${v}px` : v;

/**
 * Header padronizado com borda inferior.
 */
const Header: FC<SkeletonCardHeaderProps> = ({
  titleWidth = "120px",
  showBadge = false,
  badgeWidth = 80,
}) => (
  <div className={styles.header}>
    <SkeletonBox height="15px" width={toPx(titleWidth)} animationDelay="0.04s" />
    {showBadge && (
      <SkeletonBadge width={badgeWidth} height={24} animationDelay="0.08s" />
    )}
  </div>
);

/**
 * Corpo do card com gap configurável.
 */
const Body: FC<SkeletonCardBodyProps> = ({ children, gap = "0.75rem", flexDirection = "column", className }) => (
  <div
    className={`${styles.body}${className ? ` ${className}` : ""}`}
    style={{display: "flex", flexDirection, gap }}
  >
    {children}
  </div>
);

const SkeletonCard: FC<SkeletonCardProps> & {
  Header: typeof Header;
  Body: typeof Body;
} = ({ children, padded = false, className, style }) => (
  <div
    className={[
      styles.card,
      padded ? styles.padded : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ")}
    style={style}
    aria-hidden
  >
    {children}
  </div>
);

SkeletonCard.Header = Header;
SkeletonCard.Body = Body;

export default SkeletonCard;