import { useContainerSize } from "@/shared/hooks/ui/useContainerSize";
import styles from "./ScaledStage.module.scss";
import { ScaledStageProps } from "./types";

// Palco das ilustrações em código: a cena é desenhada num tamanho fixo (px) e
// escalada para a largura do contêiner; a altura vem do aspect-ratio, então o
// layout não depende da escala. Decorativo: aria-hidden e sem ponteiro
const ScaledStage = ({ width, height, active, className, children }: ScaledStageProps) => {
  const { ref, width: frameWidth } = useContainerSize<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`${styles.frame} ${className ?? ""}`}
      style={{ aspectRatio: `${width} / ${height}` }}
      data-active={active}
      aria-hidden
    >
      <div
        className={styles.stage}
        style={{
          width,
          height,
          transform: `scale(${frameWidth / width})`,
          visibility: frameWidth ? undefined : "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default ScaledStage;
