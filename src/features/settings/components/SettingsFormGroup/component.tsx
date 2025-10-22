import { FC } from "react";
import { SettingsFormGroupProps } from "./types";
import styles from "./SettingsFormGroup.module.scss";
import classNames from "classnames";

const SettingsFormGroup: FC<SettingsFormGroupProps> = ({
  label,
  htmlFor,
  description,
  children,
  className,
}) => {
  return (
    <div className={classNames(styles.group, className)}>
      <label htmlFor={htmlFor}>{label}</label>
      {children}
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
};

export default SettingsFormGroup;