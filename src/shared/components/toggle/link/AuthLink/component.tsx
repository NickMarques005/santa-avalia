import { Link } from "react-router-dom";
import styles from "./AuthLink.module.scss";
import clsx from "clsx";
import { AuthLinkProps, Variant } from "./types";

const variantClassMap: Record<Variant, string> = {
  admin: styles.admin,
  "admin-light": styles.adminLight,
  default: styles.default,
  "default-light": styles.defaultLight,
  prompt: styles.prompt,
};

const AuthLink = ({ to, label, variant }: AuthLinkProps) => {
  return (
    <Link
      to={to}
      className={clsx(styles.styledLink, variant ? variantClassMap[variant] : null)}
    >
      {label}
    </Link>
  );
};

export default AuthLink;
