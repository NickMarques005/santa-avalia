import styles from "./FooterLinksSection.module.scss";
import { useFooterGeneralLinks } from "./hooks/useFooterGeneralLinks";

const FooterLinksSection: React.FC = () => {
  const { linkGroups } = useFooterGeneralLinks();

  return (
    <div className={styles.linksContainer}>
      {linkGroups.map((group) => (
        <div key={group.title} className={styles.linkSection}>
          <h4 className={styles.sectionTitle}>{group.title}</h4>
          {group.links.map((link) => (
            <a
              key={link.label}
              className={styles.linkItem}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
      ))}
    </div>
  );
};

export default FooterLinksSection;
