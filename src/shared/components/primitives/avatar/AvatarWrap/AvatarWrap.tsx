import React from "react";
import clsx from "clsx";
import styles from "./AvatarWrap.module.scss";
import { AvatarWrapProps } from "./types";
import { normalizeSize } from "@/shared/utils/ui/size/componentSize";

const DEFAULT_SIZE: Record<NonNullable<AvatarWrapProps["shape"]>, number> = {
  circle: 64,
  rounded: 64,
  banner: 140,
};

// Radius proporcional ao tamanho do avatar (ratio calibrada para bater com o
// antigo valor fixo de 14px em size=64), com clamps para não virar um
// "círculo" em avatares pequenos nem um blob em avatares grandes.
const ROUNDED_RADIUS_RATIO = 0.22;
const ROUNDED_RADIUS_MIN = 4;
const ROUNDED_RADIUS_MAX = 32;

const AvatarWrap: React.FC<AvatarWrapProps> = ({
  src,
  alt,
  icon: Icon,
  size,
  fallbackIconSize,
  shape = "rounded",
  aspectRatio,
  variant = "filled",
  scheme = "primary",
  color,
  className,
  style,
}) => {
  const resolvedSize = size ?? DEFAULT_SIZE[shape];
  const { css: cssSize, px: pxSize } = normalizeSize(resolvedSize);
  const baseForIcon = Number.isFinite(pxSize) ? pxSize : DEFAULT_SIZE[shape];
  const iconSize = fallbackIconSize ?? Math.max(14, Math.round(baseForIcon * 0.22));

  const hasCustomAspectRatio = shape === "rounded" && aspectRatio !== undefined;

  const roundedRadius =
    shape === "circle"
      ? undefined
      : Math.min(ROUNDED_RADIUS_MAX, Math.max(ROUNDED_RADIUS_MIN, Math.round(baseForIcon * ROUNDED_RADIUS_RATIO)));

  const sizeStyle: React.CSSProperties = {
    ...(shape === "banner"
      ? { width: "100%", height: cssSize }
      : hasCustomAspectRatio
        ? { width: cssSize, height: "auto", aspectRatio: String(aspectRatio) }
        : { width: cssSize, height: cssSize }),
    ...(roundedRadius !== undefined ? { borderRadius: `${roundedRadius}px` } : {}),
  };

  return (
    <div
      className={clsx(
        styles.wrap,
        styles[shape],
        styles[`variant-${variant}`],
        styles[`scheme-${scheme}`],
        className,
      )}
      style={{ ...sizeStyle, ...style }}
    >
      {src ? (
        <img src={src} alt={alt} className={styles.image} />
      ) : (
        <div
          className={styles.fallback}
          aria-hidden
          style={color ? { background: color } : undefined}
        >
          <Icon size={iconSize} color="currentColor" />
        </div>
      )}
    </div>
  );
};

export default AvatarWrap;
