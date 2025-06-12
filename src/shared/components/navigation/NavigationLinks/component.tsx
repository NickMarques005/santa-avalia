import { NavigationLinksProps } from "./types";
import styles from "./NavigationLinks.module.scss";
import { BaseLink, BaseLinkVariant } from "@/shared/components/toggle/link/BaseLink";

const NavigationLinks = ({ links }: NavigationLinksProps) => {
  return (
    <nav className={styles.container}>
      {links.map((link, index) => (
        <BaseLink
          key={index}
          navigateTo={link.navigateTo}
          variant={link.variant as BaseLinkVariant}
          isToggle={link.isToggle}
        >
          {link.label}
        </BaseLink>
      ))}
    </nav>
  );
};

export default NavigationLinks;
