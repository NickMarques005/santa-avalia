import { useMemo } from "react";
import clsx from "clsx";
import { BaseModalProps } from "./types";
import styles from "./BaseModal.module.scss";

const toCssValue = (v?: string | number) =>
  typeof v === "number" ? `${v}px` : v;

const BaseModal = ({
  children,
  size = "md",
  borderRadius = "md",
  modalClassName,
  maxWidth,
  maxHeight,
  padding,
  style,
}: BaseModalProps) => {
  const modalStyle = useMemo(() => {
    const customStyle: React.CSSProperties = { ...style };
    if (maxWidth) customStyle.maxWidth = toCssValue(maxWidth);
    if (maxHeight) customStyle.maxHeight = toCssValue(maxHeight);
    if (padding !== undefined) customStyle.padding = toCssValue(padding);
    return customStyle;
  }, [maxWidth, maxHeight, padding, style]);

  return (
    <div
      className={clsx(
        styles.modal,
        styles[size],
        styles[`radius-${borderRadius}`],
        modalClassName
      )}
      style={modalStyle}
      onClick={(e) => e.stopPropagation()}
    >
      {children}
    </div>
  );
};

export default BaseModal;