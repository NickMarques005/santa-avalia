import React from "react";
import clsx from "clsx";
import styles from "./AvatarWrap.module.scss";
import { AvatarWrapProps } from "./types";
import { normalizeSize } from "@/shared/utils/ui/size/componentSize";
import NeuroNoiseShader from "@/shared/components/primitives/background/NeuroNoiseShader";

const DEFAULT_SIZE: Record<NonNullable<AvatarWrapProps["shape"]>, number> = {
  circle: 64,
  rounded: 64,
  banner: 140,
};

const ROUNDED_RADIUS_RATIO = 0.12;

const AvatarWrap: React.FC<AvatarWrapProps> = ({
  src,
  alt,
  icon: Icon,
  size,
  fallbackIconSize,
  shape = "rounded",
  aspectRatio,
  radius,
  variant = "filled",
  scheme = "primary",
  color,
  caustics,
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
      : radius !== undefined
        ? typeof radius === "number"
          ? `${radius}px`
          : radius
        : `${baseForIcon * ROUNDED_RADIUS_RATIO}px`;

  const sizeStyle: React.CSSProperties = {
    ...(shape === "banner"
      ? { width: "100%", height: cssSize }
      : hasCustomAspectRatio
        ? { width: cssSize, height: "auto", aspectRatio: String(aspectRatio) }
        : { width: cssSize, height: cssSize }),
    ...(roundedRadius !== undefined ? { borderRadius: roundedRadius } : {}),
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
          {caustics && <NeuroNoiseShader {...(caustics === true ? {} : caustics)} />}
          <Icon size={iconSize} color="currentColor" className={styles.fallbackIcon} />
        </div>
      )}
    </div>
  );
};

export default AvatarWrap;
