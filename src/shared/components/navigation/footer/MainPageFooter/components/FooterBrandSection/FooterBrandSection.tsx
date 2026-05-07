import styles from "./FooterBrandSection.module.scss";
import images from "@/shared/utils/ui/images/images";
import { socialMediaLinkGroup } from "@/shared/constants/links/socialMediaLinks";

const FooterBrandSection = () => {
  const unisantaLogo =
    images.generic_images.logo.unisanta_logo_original_icon_white;
  return (
    <div className={styles.logoSection}>
      <img className={styles.logo} src={unisantaLogo} alt="Logo" />
      <div className={styles.infoContainer}>
        <p>Conectando pessoas, avaliando projetos, impulsionando o futuro.</p>
        <div className={styles.socialIcons}>
          {socialMediaLinkGroup.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
            >
              {link.icon && <link.icon color="white" size={24} />}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FooterBrandSection;
