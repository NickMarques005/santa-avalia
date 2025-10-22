import { FC } from "react";
import classNames from "classnames";
import { SettingsMainContainerProps } from "./types";
import styles from "./SettingsMainContainer.module.scss";
import SettingsSectionHeader from "./components/SettingsMainHeader";

const SettingsMainContainer: FC<SettingsMainContainerProps> = ({
  title,
  description,
  children,
  className,
}) => {
  return (
    <section className={classNames(styles.main, className)}>
      {(title || description) && (
        <SettingsSectionHeader title={title!} description={description} />
      )}
      <div className={styles.sectionContent}>
        {children}
      </div>
    </section>
  );
};

export default SettingsMainContainer;
