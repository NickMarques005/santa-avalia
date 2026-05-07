import { FC, ReactNode } from "react";
import styles from "./SkeletonSection.module.scss";
import SkeletonBox from "../../box/SkeletonBox";
import SkeletonBadge from "../../badge/SkeletonBadge";

interface SkeletonSectionProps {
  /** Largura da linha de título no header */
  titleWidth?: string | number;
  /** Exibe badge de contagem no canto direito do header */
  showBadge?: boolean;
  badgeWidth?: string | number;
  /** Conteúdo do corpo da seção */
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const toPx = (v?: string | number) =>
  v == null ? undefined : typeof v === "number" ? `${v}px` : v;

/**
 * Seção com card border, header com título skeleton e corpo configurável.
 *
 * Exemplo:
 * <SkeletonSection titleWidth="120px" showBadge>
 *   <SkeletonAvatarRow />
 *   <SkeletonAvatarRow animationDelay="0.1s" />
 * </SkeletonSection>
 */
const SkeletonSection: FC<SkeletonSectionProps> = ({
  titleWidth = "120px",
  showBadge = false,
  badgeWidth = 80,
  children,
  className,
  style,
}) => (
  <div
    className={`${styles.section}${className ? ` ${className}` : ""}`}
    style={style}
    aria-hidden
  >
    <div className={styles.header}>
      <SkeletonBox height="16px" width={toPx(titleWidth)} animationDelay="0.04s" />
      {showBadge && <SkeletonBadge width={badgeWidth} height={24} animationDelay="0.08s" />}
    </div>
    <div className={styles.body}>{children}</div>
  </div>
);

export default SkeletonSection;