import React from "react";
import styles from "./ActionBar.module.scss";
import classNames from "classnames";
import { ActionBarProps } from "./types";

const ActionBar: React.FC<ActionBarProps> = ({ children, className }) => (
  <div className={classNames(styles.actions, className)}>{children}</div>
);

export default ActionBar;