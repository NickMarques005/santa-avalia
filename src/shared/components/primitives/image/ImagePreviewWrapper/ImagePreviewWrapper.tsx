import React, { useState } from "react";
import clsx from "clsx";
import styles from "./ImagePreviewWrapper.module.scss";
import ImageOverlay from "@/shared/components/primitives/image/ImageOverlay";
import { ImagePreviewWrapperProps } from "./types";

const ImagePreviewWrapper: React.FC<ImagePreviewWrapperProps> = ({
  src,
  alt = "Imagem",
  square = false,
  overlayText = "Alterar imagem",
  overlayIcon,
  onClick,
  className,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={clsx(styles.preview, square && styles.square, className)}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img src={src} alt={alt} className={styles.image} />
      <ImageOverlay
        text={overlayText}
        icon={overlayIcon}
        visible={isHovered}
      />
    </div>
  );
};

export default ImagePreviewWrapper;
