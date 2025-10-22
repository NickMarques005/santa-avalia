// SettingsSectionContainer.tsx
import { FC } from "react";
import styles from "./SettingsSectionContainer.module.scss";
import classNames from "classnames";
import { SettingsSectionContainerProps } from "./types";

const SettingsSectionContainer: FC<SettingsSectionContainerProps> = ({
  children,
  className,
}) => {
  return <section className={classNames(styles.container, className)}>{children}</section>;
};

export default SettingsSectionContainer;
