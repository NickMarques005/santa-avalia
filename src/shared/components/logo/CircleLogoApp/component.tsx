import images from "@/shared/utils/ui/images/images";
import styles from "./CircleLogoApp.module.scss";
import { CircleLogoAppProps } from "./types";

const CircleLogoApp: React.FC<CircleLogoAppProps> = ({
  isLink = true,
  showLabel = true,
  navigateTo,
}) => {
  const outlineWhiteLogoImage =
    images.generic_images.logo.santaavalia_icon_outline_white;

  const circleLogoContent = (
    <div className={styles.circleLogoContainer}>
      <div className={styles.circleLogo}>
        <img src={outlineWhiteLogoImage} alt="Logo Santa Avalia branca" />
      </div>
      {showLabel && <span className={styles.circleLogoLabel}>SantaAvalia</span>}
    </div>
  );

  return isLink ? (
    <a className={styles.circleLogoLinkWrapper} onClick={navigateTo}>
      {circleLogoContent}
    </a>
  ) : (
    circleLogoContent
  );
};

export default CircleLogoApp;
