import { FC, FormHTMLAttributes } from "react";
import styles from "./SettingsForm.module.scss";
import classNames from "classnames";

const SettingsForm: FC<FormHTMLAttributes<HTMLFormElement>> = ({
  className,
  ...props
}) => {
  return (
    <form className={classNames(styles.form, className)} {...props} />
  );
};

export default SettingsForm;
