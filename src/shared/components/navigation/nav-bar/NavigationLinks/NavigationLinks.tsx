import { NavigationLinksProps } from "./types";
import styles from "./NavigationLinks.module.scss";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";

const NavigationLinks = ({ links }: NavigationLinksProps) => {
  return (
    <nav className={styles.container}>
      {links.map((link, index) => (
        <ButtonLink
          key={index}
          to={link.navigateTo}
          variant={link.variant}
          scheme={link.scheme}
        >
          {link.label}
        </ButtonLink>
      ))}
    </nav>
  );
};

export default NavigationLinks;
