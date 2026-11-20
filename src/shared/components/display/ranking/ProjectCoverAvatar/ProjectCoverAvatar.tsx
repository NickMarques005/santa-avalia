import React, { useState } from "react";
import clsx from "clsx";
import images from "@/shared/utils/ui/images/images";
import styles from "./ProjectCoverAvatar.module.scss";

interface ProjectCoverAvatarProps {
  image: string | null;
  size?: "sm" | "md";
  className?: string;
}

// Capa do projeto; sem imagem (ou se ela falhar) mostra a ilustração de projeto (mesma do live).
const ProjectCoverAvatar: React.FC<ProjectCoverAvatarProps> = ({ image, size = "md", className }) => {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(image) && !failed;

  return (
    <span className={clsx(styles.avatar, styles[size], !showImage && styles.fallback, className)} aria-hidden="true">
      {showImage ? (
        <img src={image!} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)} />
      ) : (
        <span
          className={styles.illustration}
          style={{ "--illustration": `url(${images.event_images.illustrations.event_project_folder_illustration})` } as React.CSSProperties}
        />
      )}
    </span>
  );
};

export default ProjectCoverAvatar;
