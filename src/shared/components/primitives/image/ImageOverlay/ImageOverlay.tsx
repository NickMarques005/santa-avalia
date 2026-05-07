import React from "react";
import clsx from "clsx";
import styles from "./ImageOverlay.module.scss";
import { ImageOverlayProps } from "./types";
import { LuUpload } from "react-icons/lu";

const ImageOverlay: React.FC<ImageOverlayProps> = ({
  text = "Alterar imagem",
  icon: Icon = LuUpload,
  iconSize = 20,
  visible = false,
  className
}) => {
  return <div className={clsx(styles.overlay, visible && styles.visible, className)}>
      <div className={styles.content}>
        {Icon && <Icon size={iconSize} color="#fff" />}
        <span className={styles.text}>{text}</span>
      </div>
    </div>;
};

export default ImageOverlay;