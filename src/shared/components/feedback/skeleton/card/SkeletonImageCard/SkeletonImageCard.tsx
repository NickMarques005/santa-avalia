import { FC } from "react";
import styles from "./SkeletonImageCard.module.scss";
import SkeletonTextBlock from "../../text/SkeletonTextBlock";
import SkeletonBox from "../../box/SkeletonBox";
import SkeletonBadge from "../../badge/SkeletonBadge";
import SkeletonCircle from "../../circle/SkeletonCircle";

type Orientation = "vertical" | "horizontal";

interface SkeletonImageCardProps {
  /** Layout do card */
  orientation?: Orientation;
  /** Altura da área de imagem (vertical) ou largura (horizontal) */
  imageSize?: string | number;
  /** Linhas de texto no corpo do card */
  lines?: number;
  /** Exibe badge de status sobre/após a imagem */
  showBadge?: boolean;
  /** Exibe rodapé com avatar stack + linha de info */
  showFooter?: boolean;
  /** Quantos avatares no rodapé */
  footerAvatars?: number;
  className?: string;
  style?: React.CSSProperties;
}

const toPx = (v?: string | number) =>
  v == null ? undefined : typeof v === "number" ? `${v}px` : v;

const SkeletonImageCard: FC<SkeletonImageCardProps> = ({
  orientation = "vertical",
  imageSize = orientation === "vertical" ? 200 : 100,
  lines = 3,
  showBadge = false,
  showFooter = false,
  footerAvatars = 3,
  className,
  style,
}) => {
  const isVertical = orientation === "vertical";

  const imageStyle = isVertical
    ? { height: toPx(imageSize) }
    : { width: toPx(imageSize) };

  return (
    <div
      className={[
        styles.card,
        isVertical ? styles.vertical : styles.horizontal,
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={style}
      aria-hidden
    >
      {/* Área de imagem */}
      <div className={styles.imageArea} style={imageStyle} />

      {/* Conteúdo */}
      <div className={`${styles.content} ${styles.padded}`}>
        {showBadge && (
          <SkeletonBadge width={90} height={22} animationDelay="0.05s" />
        )}

        <SkeletonTextBlock lines={lines} lineHeight="14px" gap="8px" />

        {showFooter && (
          <div className={styles.footer}>
            <div className={styles.avatarStack}>
              {Array.from({ length: footerAvatars }, (_, i) => (
                <SkeletonCircle
                  key={i}
                  size={26}
                  style={{
                    border: "2px solid #fff",
                    animationDelay: `${i * 0.06}s`,
                  }}
                />
              ))}
            </div>
            <SkeletonBox width="60px" height="12px" animationDelay="0.15s" />
          </div>
        )}
      </div>
    </div>
  );
};

export default SkeletonImageCard;