import { Tooltip } from "@mui/material";
import { CSSProperties, useEffect, useRef, useState } from "react";
import styles from "./NameWithTooltip.module.scss";
import clsx from "clsx";

interface NameWithTooltipProps {
  text: string;
  className?: string;
  style?: CSSProperties;
  placement?: "top" | "bottom" | "left" | "right";
  lines?: number;
  fontSize?: string;
  fontWeight?: CSSProperties["fontWeight"];
  color?: string;
}

const NameWithTooltip: React.FC<NameWithTooltipProps> = ({
  text,
  className,
  style,
  placement = "top",
  lines = 1,
  fontSize,
  fontWeight,
  color,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isTruncated, setIsTruncated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () =>
      setIsTruncated(
        lines === 1
          ? el.scrollWidth > el.clientWidth
          : el.scrollHeight > el.clientHeight,
      );
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [text, lines]);

  const inlineStyle: CSSProperties = {
    ...(lines > 1 && { WebkitLineClamp: lines }),
    ...(fontSize && { fontSize }),
    ...(fontWeight && { fontWeight }),
    ...(color && { color }),
    ...style,
  };

  const content = (
    <div
      ref={ref}
      className={clsx(
        lines === 1 ? styles.singleLine : styles.multiLine,
        className,
      )}
      style={inlineStyle}
    >
      {text}
    </div>
  );

  // Sempre dentro do Tooltip (título vazio = sem tooltip) para o elemento medido não ser remontado.
  return (
    <Tooltip title={isTruncated ? text : ""} arrow placement={placement}>
      {content}
    </Tooltip>
  );
};

export default NameWithTooltip;
