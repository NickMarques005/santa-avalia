import clsx from "clsx";
import styles from "./RequiredFieldLabel.module.scss";
import { RequiredFieldLabelProps } from "./types";
import RequiredBadge from "@/shared/components/composition/label/RequiredBadge";

const RequiredFieldLabel = ({
  htmlFor,
  children,
  required = false,
  requiredColor,
  className,
}: RequiredFieldLabelProps) => {
  return (
    <label htmlFor={htmlFor} className={clsx(styles.label, className)}>
      {children}
      {required && (
        <>
          {" "}
          <RequiredBadge color={requiredColor} />
        </>
      )}
    </label>
  );
};

export default RequiredFieldLabel;
