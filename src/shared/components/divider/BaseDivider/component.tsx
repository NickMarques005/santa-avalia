import styles from "./BaseDivider.module.scss";
import clsx from "clsx";
import { BaseDividerProps } from "./types";

const BaseDivider: React.FC<BaseDividerProps> = ({
  margin,
  width,
  maxWidth,
  color,
  thickness,
  className,
  style,
}) => {
  const inline: React.CSSProperties = {
    ...(margin ? { margin } : undefined),
    ...(width ? { width } : undefined),
    ...(maxWidth ? { maxWidth } : undefined),
    ...(thickness ? { height: thickness } : undefined),
    ...(color ? { backgroundColor: color } : undefined),
    ...style,
  };

  return <div className={clsx(styles.divider, className)} style={Object.keys(inline).length ? inline : undefined} />;
};

export default BaseDivider;