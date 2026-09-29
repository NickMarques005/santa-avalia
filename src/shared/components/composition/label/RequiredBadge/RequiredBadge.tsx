import clsx from "clsx";
import styles from "./RequiredBadge.module.scss";
import { RequiredBadgeProps } from "./types";

// Asterisco de "obrigatório" desacoplado de um <label>/htmlFor — pra usar em
// títulos de seção (ex: ContentSection headerSmallContent) que sinalizam uma
// regra obrigatória sem estarem presos a um único input (ex: "min 1 membro").
// Mesmo estilo do asterisco usado dentro de RequiredFieldLabel.
const RequiredBadge: React.FC<RequiredBadgeProps> = ({ color, className }) => {
  return (
    <>
      <span
        className={clsx(styles.asterisk, className)}
        style={color ? { color } : undefined}
        aria-hidden="true"
      >
        *
      </span>
      <span className={styles.srOnly}> (obrigatório)</span>
    </>
  );
};

export default RequiredBadge;
