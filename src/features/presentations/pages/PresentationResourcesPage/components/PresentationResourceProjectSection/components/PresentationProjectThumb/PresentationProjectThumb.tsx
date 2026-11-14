import React, { useState } from "react";
import clsx from "clsx";
import { TbFolderOpen } from "react-icons/tb";
import images from "@/shared/utils/ui/images/images";
import styles from "./PresentationProjectThumb.module.scss";

const PROJECT_ILLUSTRATION = images.event_images.illustrations.event_project_folder_illustration;

interface PresentationProjectThumbProps {
  url?: string | null;
  size?: number;
}

// Capa do projeto → ilustração de projeto (a do live) → ícone, descendo a cada falha.
const PresentationProjectThumb: React.FC<PresentationProjectThumbProps> = ({ url, size = 44 }) => {
  const [failed, setFailed] = useState(0);
  const src = [url, PROJECT_ILLUSTRATION].filter(Boolean)[failed];
  const isIllustration = Boolean(src) && src !== url;
  const onError = () => setFailed((n) => n + 1);

  // A ilustração é pintada por máscara (como no live); o <img hidden> só detecta falha de carga.
  return (
    <span
      className={clsx(styles.thumb, isIllustration && styles.illustrated)}
      style={{ "--thumb-size": `${size}px` } as React.CSSProperties}
    >
      {!src ? (
        <TbFolderOpen size={Math.round(size * 0.4)} />
      ) : isIllustration ? (
        <>
          <span className={styles.illustration} style={{ "--illustration": `url(${src})` } as React.CSSProperties} />
          <img src={src} alt="" hidden onError={onError} />
        </>
      ) : (
        <img src={src} alt="" onError={onError} />
      )}
    </span>
  );
};

export default PresentationProjectThumb;
