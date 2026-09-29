import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import styles from "./DesktopTopicHeader.module.scss";
import { DesktopTopicHeaderProps } from "./types";

const DesktopTopicHeader = ({
  title,
  description,
  children,
  imageSrc,
  imageAlt = "",
}: DesktopTopicHeaderProps) => {
  const { isTabletOrLarger } = useResponsive();
  const [imageLoaded, setImageLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Reseta o estado se a imagem mudar
  useEffect(() => {
    setImageLoaded(false);
  }, [imageSrc]);

  // Se a imagem já estiver no cache do navegador, o load pode resolver
  // antes/sem disparar o evento `load` que o React consegue capturar —
  // sem isto, `imageLoaded` fica preso em `false` e a ilustração some.
  useLayoutEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setImageLoaded(true);
    }
  }, [imageSrc]);

  return (
    <div className={styles.header}>
      <div className={styles.infoContainer}>
        <h2>{title}</h2>
        {description && isTabletOrLarger && (
          <div className={styles.infoDescription}>
            <span>{description}</span>
          </div>
        )}
      </div>

      {children && <div className={styles.actionsContainer}>{children}</div>}

      {imageSrc && (
        <div className={styles.imageContainer}>
          <img
            ref={imgRef}
            src={imageSrc}
            alt={imageAlt}
            className={`${styles.image} ${imageLoaded ? styles.imageLoaded : ""}`}
            onLoad={() => setImageLoaded(true)}
          />
        </div>
      )}
    </div>
  );
};

export default DesktopTopicHeader;
