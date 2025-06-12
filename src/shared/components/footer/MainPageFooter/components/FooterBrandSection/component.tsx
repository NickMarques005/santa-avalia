import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import styles from "./FooterBrandSection.module.scss";
import { useFooterSocialLinks } from "./hooks/useFooterSocialLinks";

const FooterBrandSection = () => {
  const { socialLinkGroup } = useFooterSocialLinks();

  return (
    <div className={styles.logoSection}>
      <img
        className={styles.logo}
        src="https://ik.imagekit.io/ogsugi6fx/santa-avalia/unisanta-logo-white.png?updatedAt=1748112728206"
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
