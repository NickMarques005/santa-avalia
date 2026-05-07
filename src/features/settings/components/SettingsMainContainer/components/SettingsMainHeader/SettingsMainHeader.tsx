import { FC } from "react";
import { SettingsMainHeaderProps } from "./types";
import styles from "./SettingsMainHeader.module.scss";
import classNames from "classnames";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";

const SettingsMainHeader: FC<SettingsMainHeaderProps> = ({
  title,
  description,
  className,
}) => {
  return (
    <div className={classNames(styles.header, className)}>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      <BaseDivider />
    </div>
  );
};

export default SettingsMainHeader;
