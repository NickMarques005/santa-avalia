import { FC } from "react";
import { SettingsMainHeaderProps } from "./types";
import styles from "./SettingsMainHeader.module.scss";
import classNames from "classnames";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";

const SettingsMainHeader: FC<SettingsMainHeaderProps> = ({
  title,
  description,
  actions,
  className,
}) => {
  return (
    <div className={classNames(styles.header, className)}>
      <div className={styles.top}>
        <div className={styles.heading}>
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
      <BaseDivider />
    </div>
  );
};

export default SettingsMainHeader;
