import images from "@/shared/utils/ui/images/images";
import styles from "./BaseLogoApp.module.scss";
import { BaseLogoAppProps, LogoVariant } from "./types";
import clsx from "clsx";

const BaseLogoApp: React.FC<BaseLogoAppProps> = ({
  showLabel = true,
  isLink = true,
  navigateTo,
  variant = "default",
  size = 45
}) => {
  const getLogoImage = (logoType: LogoVariant) => {
    switch (logoType) {
      case "default":
        return images.generic_images.logo.santaavalia_icon_default;
      case "outline-red":
        return images.generic_images.logo.santaavalia_icon_outline_red;
      case "outline-white":
        return images.generic_images.logo.santaavalia_icon_outline_white;
      default:
        return images.generic_images.logo.santaavalia_icon_default;
    }
  };

  const logoContent = (
    <div className={clsx(styles.logoContainer, variant)}>
      <img
        src={getLogoImage(variant)}
        alt="Logo Santa Avalia"
        className={styles.logoImage}
        style={{ width: size, height: size }}
      />
      {showLabel && (
        <span
          className={clsx(styles.logoLabel, {
            [styles["custom-white"]]: variant === "outline-white",
          })}
        >
          Santa Avalia
        </span>
      )}
    </div>
  );

  return isLink ? (
    <a className={styles.logoLinkWrapper} onClick={navigateTo}>
      {logoContent}
    </a>
  ) : (
    logoContent
  );
};

export default BaseLogoApp;
