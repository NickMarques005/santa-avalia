import React from "react";
import images from "@/shared/utils/ui/images/images";
import styles from "./WrapperLogoApp.module.scss";
import { WrapperLogoAppProps, WrapperLogoVariant } from "./types";
import clsx from "clsx";
import { normalizeSize } from "@/shared/utils/ui/size/componentSize";

const LOGO_IMAGE_MAP: Record<WrapperLogoVariant, string> = {
  default: images.generic_images.logo.santaavalia_icon_default,
  dark: images.generic_images.logo.santaavalia_icon_outline_white,
  "filled-red": images.generic_images.logo.santaavalia_icon_outline_white,
  "filled-admin": images.generic_images.logo.santaavalia_icon_admin_white,
  "outline-black": images.generic_images.logo.santaavalia_icon_outline_black,
};

const WrapperLogoApp: React.FC<WrapperLogoAppProps> = ({
  isLink = true,
  showLabel = true,
  navigateTo,
  size = "44px",
  radius = "0.75rem",
  variant = "default",
  className,
  style,
}) => {
  const normalized = normalizeSize(size);
  const cssSize = normalized.css;
  const pxSize = normalized.px ?? 44;
  const labelFontPx = Math.max(10, Math.round(pxSize * 0.42));

  const imgSrc = LOGO_IMAGE_MAP[variant] ?? images.generic_images.logo.santaavalia_icon_default;

  const wrapperStyle: React.CSSProperties = {
    ...style,
    // variáveis css que o SCSS usa
    ["--logo-size" as any]: cssSize,
    ["--logo-radius" as any]: radius,
    ["--label-font-size" as any]: `${labelFontPx}px`,
  };

  const LogoInner = (
    <div
      className={clsx(
        styles.wrapperLogoContainer,
        styles[`variant-${variant}`], // aplica a variante no container
        className
      )}
      style={wrapperStyle}
    >
      <div className={styles.wrapperLogo} aria-hidden>
        <img src={imgSrc} alt="Logo Santa Avalia" />
      </div>

      {showLabel && (
        <span className={styles.wrapperLogoLabel}>SantaAvalia</span>
      )}
    </div>
  );

  if (!isLink) return LogoInner;

  if (typeof navigateTo === "function") {
    return (
      <a
        className={styles.wrapperLogoLinkWrapper}
        onClick={(e) => {
          e.preventDefault();
          navigateTo();
        }}
        href="#"
        aria-label="Ir para página inicial"
      >
        {LogoInner}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={styles.wrapperLogoLinkWrapper}
      onClick={() => {}}
      aria-label="Logo"
      style={{ background: "transparent", border: "none", padding: 0 }}
    >
      {LogoInner}
    </button>
  );
};

export default WrapperLogoApp;