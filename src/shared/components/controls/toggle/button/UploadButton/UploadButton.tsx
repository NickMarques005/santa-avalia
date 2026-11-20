import React from "react";
import clsx from "clsx";
import styles from "./UploadButton.module.scss";
import { LuUpload } from "react-icons/lu";
import { UploadButtonProps } from "./types";
const UploadButton: React.FC<UploadButtonProps> = ({
  text = "Escolher arquivo",
  hint,
  iconSize = 20,
  onClick,
  square = false,
  className
}) => {
  return <button type="button" className={clsx(styles.uploadButton, square && styles.square, className)} onClick={onClick}>
      <LuUpload size={iconSize} color="#64748b" />
      <span className={styles.text}>{text}</span>
      {hint && <span className={styles.hint}>{hint}</span>}
    </button>;
};
export default UploadButton;