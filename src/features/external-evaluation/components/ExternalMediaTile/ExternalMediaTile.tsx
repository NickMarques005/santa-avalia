import React, { useState } from "react";
import clsx from "clsx";
import images from "@/shared/utils/ui/images/images";
import styles from "./ExternalMediaTile.module.scss";

type MediaKind = "event" | "presentation" | "project";

interface ExternalMediaTileProps {
  kind: MediaKind;
  /** Imagem real (evento/projeto); sem ela — ou se falhar — entra a ilustração 3D do app. */
  src?: string | null;
  size?: number;
  className?: string;
}

const FALLBACK: Record<MediaKind, string> = {
  event: images.event_images.icons.event_colorful_icon,
  presentation: images.presentation_images.presentation_colorful_icon,
  project: images.event_images.illustrations.event_project_folder_illustration,
};

/**
 * Miniatura das páginas do avaliador externo: evento (ícone colorido do evento sobre fundo claro) e projeto (pasta 3D tingida
 * de vermelho, mesma técnica de máscara dos cards do live). As avaliações usam o ícone das linhas do live, não este tile.
 */
const ExternalMediaTile: React.FC<ExternalMediaTileProps> = ({ kind, src, size = 56, className }) => {
  const [failed, setFailed] = useState(false);
  const showImage = !!src && !failed;

  return (
    <span
      className={clsx(styles.tile, styles[kind === "presentation" ? "event" : kind], showImage && styles.withImage, className)}
      style={{ "--tile-size": `${size}px` } as React.CSSProperties}
      aria-hidden="true"
    >
      {showImage ? (
        <img className={styles.image} src={src} alt="" onError={() => setFailed(true)} />
      ) : kind === "project" ? (
        <span className={styles.tinted} style={{ "--fallback-image": `url(${FALLBACK.project})` } as React.CSSProperties} />
      ) : (
        <img className={styles.illustration} src={FALLBACK[kind]} alt="" draggable={false} />
      )}
    </span>
  );
};

export default ExternalMediaTile;
