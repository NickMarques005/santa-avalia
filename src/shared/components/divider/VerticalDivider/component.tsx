import { VerticalDividerProps } from "./types";
import styles from "./VerticalDivider.module.scss";
import clsx from "clsx";

const VerticalDivider: React.FC<VerticalDividerProps> = ({
  margin,
  height,
  color,
  thickness,
  className,
  style,
}) => {
  const inline: React.CSSProperties = {
    ...(margin ? { margin } : undefined),
    ...(height ? { height } : undefined),
    ...(thickness ? { width: thickness } : undefined),
    ...(color ? { backgroundColor: color } : undefined),
    ...style,
  };

  return <div className={clsx(styles.verticalDivider, className)} style={Object.keys(inline).length ? inline : undefined} />;
};

export default VerticalDivider;