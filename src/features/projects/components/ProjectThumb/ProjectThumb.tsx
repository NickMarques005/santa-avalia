import React, { useState } from "react";
import clsx from "clsx";
import images from "@/shared/utils/ui/images/images";
import styles from "./ProjectThumb.module.scss";

const PROJECT_ILLUSTRATION = images.event_images.illustrations.event_project_folder_illustration;

interface ProjectThumbProps {
  url?: string | null;
  size?: number;
  className?: string;
}

// Capa do projeto ou, sem capa (ou se ela falhar), a ilustração de projeto. Fica vermelha quando um ancestral com
// `data-thumb-host` recebe hover — o card inteiro "acende" junto.
const ProjectThumb: React.FC<ProjectThumbProps> = ({ url, size = 48, className }) => {
  const [failed, setFailed] = useState(false);
  const showImage = !!url && !failed;

  return (
    <span className={clsx(styles.thumb, className)} style={{ "--thumb-size": `${size}px` } as React.CSSProperties}>
      {showImage ? (
        <img src={url} alt="" className={styles.image} loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <span
          className={styles.illustration}
          style={{ "--illustration": `url(${PROJECT_ILLUSTRATION})` } as React.CSSProperties}
          aria-hidden="true"
        />
      )}
    </span>
  );
};

export default ProjectThumb;
