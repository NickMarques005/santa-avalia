import React from "react";
import styles from "./HighlightBackgroundIllustration.module.scss";
import images from "@/shared/utils/ui/images/images";

const HighlightBackgroundIllustration: React.FC = () => {
  const src =
    images.task_images.illustrations.highlight_tasks_background_illustration;

  if (!src) return null;

  return (
    <div className={styles.area} aria-hidden="true">
      <img className={styles.image} src={src} alt="" loading="lazy" />
    </div>
  );
};

export default HighlightBackgroundIllustration;
