import React from "react";
import styles from "./FormActions.module.scss";
import classNames from "classnames";
import { FormActionsProps } from "./types";

const FormActions: React.FC<FormActionsProps> = ({ children, className }) => (
  <div className={classNames(styles.actions, className)}>{children}</div>
);

export default FormActions;