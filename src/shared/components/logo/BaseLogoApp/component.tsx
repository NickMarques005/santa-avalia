import images from "@/shared/utils/ui/images/images";
import styles from "./BaseLogoApp.module.scss";
import { BaseLogoAppProps } from "./types";
import clsx from "clsx";

const BaseLogoApp: React.FC<BaseLogoAppProps> = ({
  showLabel = true,
  isLink = true,
  type = "default",
  navigateTo,
  variant,
}) => {
  const getLogoImage = (logoType: string) => {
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
        src={getLogoImage(type)}
        alt="Logo SantaAvalia"
        className={styles.logoImage}
      />
      {showLabel && (
        <span
          className={clsx(styles.logoLabel, {
            [styles["custom-white"]]: variant === "custom-white",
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
