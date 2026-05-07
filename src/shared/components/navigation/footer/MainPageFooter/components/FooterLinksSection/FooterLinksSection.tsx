import React from "react";
import { Link } from "react-router-dom";
import { FOOTER_GENERAL_LINKS } from "./constants/footerGeneralLinks";
import styles from "./FooterLinksSection.module.scss";

const FooterLinksSection: React.FC = () => {
  return (
    <div className={styles.linksContainer}>
      {FOOTER_GENERAL_LINKS.map((group) => (
        <div key={group.title} className={styles.linkSection}>
          <h4 className={styles.sectionTitle}>{group.title}</h4>
          {group.links.map((link) =>
            link.external ? (
              <a
                key={link.label}
                className={styles.linkItem}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            ) : (
              <Link key={link.label} className={styles.linkItem} to={link.href}>
                {link.label}
              </Link>
            ),
          )}
        </div>
      ))}
    </div>
  );
};

export default FooterLinksSection;
