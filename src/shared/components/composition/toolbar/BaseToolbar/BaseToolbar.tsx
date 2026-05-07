import clsx from "clsx";
import { BaseToolbarProps } from "./types";
import styles from "./BaseToolbar.module.scss";

const BaseToolbar: React.FC<BaseToolbarProps> = ({
  children,
  className,
  ...rest
}) => {
  return (
    <div className={clsx(styles.toolbar, className)} {...rest}>
      {children}
    </div>
  );
};

export default BaseToolbar;
