// src/shared/components/logo/WrapperLogoApp.tsx
import React from "react";
import images from "@/shared/utils/ui/images/images";
import styles from "./WrapperLogoApp.module.scss";
import { WrapperLogoAppProps, WrapperLogoVariant } from "./types";
import clsx from "clsx";
import { normalizeSize } from "@/shared/utils/ui/size/componentSize";

const WrapperLogoApp: React.FC<WrapperLogoAppProps> = ({
  isLink = true,
  showLabel = true,
  navigateTo,
  size = "44px",
  radius = "0.75rem",
  variant = "outline-white",
  className,
  style,
}) => {
  const getVariantConfig = (type: WrapperLogoVariant) => {
    switch (type) {
      case "default":
        return {
          background:
            "linear-gradient(0deg, rgba(253, 218, 218, 0.5), rgba(255, 242, 242, 0.5))",
          img: images.generic_images.logo.santaavalia_icon_default,
          labelColor: "#b30000",
        };
      case "dark":
        return {
          background: "linear-gradient(0deg, #222222ff, #000000ff)",
          img: images.generic_images.logo.santaavalia_icon_outline_white,
          labelColor: "#000",
        };
      case "outline-white":
        return {
          background: "linear-gradient(0deg, #853030, #EB5555)",
          img: images.generic_images.logo.santaavalia_icon_outline_white,
          labelColor: "#ffffff",
        };
      case "outline-black":
        return {
          background: "#ffffff",
          img: images.generic_images.logo.santaavalia_icon_outline_black,
          labelColor: "#111827",
        };
      default:
        return {
          background: "transparent",
          img: images.generic_images.logo.santaavalia_icon_default,
          labelColor: "#b30000",
        };
    }
  };

  const { background, img, labelColor } = getVariantConfig(variant);

  const normalized = normalizeSize(size);
  const cssSize = normalized.css;
  const pxSize = normalized.px; // número em px

  const basePx = Number.isFinite(pxSize) ? pxSize : 44;
  const labelFontPx = Math.round(basePx * 0.42);

  const labelStyle: React.CSSProperties = {
    fontSize: `${labelFontPx}px`,
    color: labelColor,
  };

  const logoStyle: React.CSSProperties = {
    background,
    width: cssSize,
    height: cssSize,
    borderRadius: radius,
  };

  const LogoInner = (
    <div className={clsx(styles.wrapperLogoContainer, className)} style={style}>
      <div className={clsx(styles.wrapperLogo, variant)} style={logoStyle} aria-hidden>
        <img src={img} alt="Logo Santa Avalia" />
      </div>

      {showLabel && (
        <span className={styles.wrapperLogoLabel} style={labelStyle}>
          SantaAvalia
        </span>
      )}
    </div>
  );

  // quando não é link, retorna apenas o conteúdo
  if (!isLink) return LogoInner;

  // quando é link e temos navigateTo -> usar <a> com preventDefault para manter semantics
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

  // caso isLink true mas sem navigateTo fornecido, renderiza botão sem ação (acessível)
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