import { Tooltip } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import styles from "./NameTooltip.module.scss";

const NameWithTooltip: React.FC<{ text: string }> = ({ text }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isTruncated, setIsTruncated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (el) {
      setIsTruncated(el.scrollWidth > el.clientWidth);
    }
  }, [text]);

  const content = (
    <div ref={ref} className={styles.name}>
      {text}
    </div>
  );

  return isTruncated ? (
    <Tooltip title={text} arrow placement="top">
      {content}
    </Tooltip>
  ) : (
    content
  );
};

export default NameWithTooltip;
