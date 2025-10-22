import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./FooterBrandSection.module.scss";
import { useFooterSocialLinks } from "./hooks/useFooterSocialLinks";
import images from "@/shared/utils/ui/images/images";

const FooterBrandSection = () => {
  const { socialLinkGroup } = useFooterSocialLinks();
  const unisantaLogo = images.generic_images.logo.unisanta_logo_original_icon_white;

  return (
    <div className={styles.logoSection}>
      <img
        className={styles.logo}
        src={unisantaLogo}
        alt="Logo"
      />
      <div className={styles.infoContainer}>
        <p>Conectando pessoas, avaliando projetos, impulsionando o futuro.</p>
        <div className={styles.socialIcons}>
          {socialLinkGroup.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
            >
              <BaseIcon name={link.icon} color="white" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FooterBrandSection;
