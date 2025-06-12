import styles from "./BaseLink.module.scss";
import clsx from "clsx";
import { BaseLinkProps, Variant } from "./types";

const variantClassMap: Record<Variant, string> = {
  light: styles.light,
  white: styles.white,
  "custom-circular-filled-gray": styles.customCircularFilledGray,
};

const BaseLink = ({
  navigateTo,
  children,
  variant,
  isToggle = false,
}: BaseLinkProps) => {
  return (
    <div className={clsx(styles.container, isToggle && styles.toggle)}>
      <a
        onClick={navigateTo}
        className={clsx(styles.link, variant ? variantClassMap[variant] : null)}
      >
        {children}
      </a>
    </div>
  );
};

export default BaseLink;
