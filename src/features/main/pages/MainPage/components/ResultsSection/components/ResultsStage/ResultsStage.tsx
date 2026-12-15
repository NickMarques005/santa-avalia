import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import { useBreakpointDown } from "@/shared/hooks/ui/useBreakpointDown";
import styles from "./ResultsStage.module.scss";
import { ArtifactId, ArtifactPiece, ArtifactPose, ResultsStageProps } from "../../types";
import ResultCard from "../ResultCard";
import PublicPageWindow from "../PublicPageWindow";
import { DocxSheet, PdfSheet, XlsxSheet } from "../ReportSheets";

// A ordem no DOM só desempata; quem decide a frente é o z da pose (profundidade).
// artifact: o que a peça seleciona ao ser tocada (as três folhas = relatórios)
const PIECES: { id: ArtifactPiece; artifact: ArtifactId; node: ReactNode }[] = [
  { id: "public", artifact: "public", node: <PublicPageWindow /> },
  { id: "xlsx", artifact: "reports", node: <XlsxSheet /> },
  { id: "docx", artifact: "reports", node: <DocxSheet /> },
  { id: "pdf", artifact: "reports", node: <PdfSheet /> },
  { id: "result", artifact: "result", node: <ResultCard /> },
];

const poseVars = (pose: ArtifactPose) =>
  ({
    "--x": pose.x,
    "--y": pose.y,
    "--rx": `${pose.rotateX}deg`,
    "--ry": `${pose.rotateY}deg`,
    "--rz": `${pose.rotateZ}deg`,
    "--s": pose.scale,
    "--z": pose.z,
    "--dim": pose.dim,
  }) as CSSProperties;

// Palco com tamanho lógico fixo, escalado para a largura da coluna. Cada peça
// se posiciona pelo centro e troca de pose só com transform e opacity
const ResultsStage = ({ active, config, onSelect }: ResultsStageProps) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const isStacked = useBreakpointDown("tabletSmall");

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  const zoom = isStacked ? config.mobileZoom : 1;
  const scale = (width / config.width) * zoom;
  // Com zoom o palco passa da coluna: centraliza e o excesso é recortado
  const offsetX = (width - config.width * scale) / 2;

  return (
    <div
      ref={viewportRef}
      className={`${styles.viewport} ${isStacked ? styles.cropped : ""}`}
      style={{ aspectRatio: `${config.width} / ${config.height * zoom}` }}
      role="img"
      aria-label="Resultado do evento com a premiação, página pública com os premiados e relatórios em PDF, Excel e Word"
    >
      <div
        className={styles.stage}
        data-active={active}
        aria-hidden
        style={
          {
            width: config.width,
            height: config.height,
            perspective: `${config.perspective}px`,
            "--persp": config.perspective,
            transform: `translateX(${offsetX}px) scale(${scale})`,
            visibility: width ? "visible" : "hidden",
            "--stage-w": `${config.width}px`,
            "--stage-h": `${config.height}px`,
          } as CSSProperties
        }
      >
        {PIECES.map(({ id, artifact, node }, index) => (
          <div
            key={id}
            className={`${styles.piece} ${styles[id]}`}
            style={{ ...poseVars(config.poses[active][id]), "--i": index } as CSSProperties}
            onClick={() => onSelect(artifact)}
          >
            {node}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResultsStage;
