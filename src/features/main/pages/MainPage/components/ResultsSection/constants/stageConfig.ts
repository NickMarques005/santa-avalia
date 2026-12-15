import { ArtifactPose, StageConfig } from "../types";

const pose = (
  x: number,
  y: number,
  scale: number,
  z: number,
  dim: number,
  rotateZ = 0,
  rotateY = 0,
  rotateX = 0,
): ArtifactPose => ({ x, y, scale, z, dim, rotateZ, rotateY, rotateX });

// Palco medido na composição aprovada ("final"): o recorte da ilustração tem
// ~900×620 nela (x 60 a 960, y 110 a 730), e as posições são o centro de cada peça em % desse recorte
export const STAGE_CONFIG: StageConfig = {
  width: 900,
  height: 620,
  perspective: 1600,
  mobileZoom: 1.12,
  poses: {
    // Premiação à frente; página pública atrás à esquerda e folhas atrás à direita
    result: {
      result: pose(51.3, 62, 1.02, 6, 0, 2, -6, 4),
      public: pose(20.5, 51.6, 1, 4, 0.08, 3, 18),
      xlsx: pose(66.5, 23, 0.62, 1, 0.14, -4, -8),
      pdf: pose(75, 33.5, 0.85, 3, 0.04, 3, -10),
      docx: pose(88.5, 33, 0.7, 2, 0.12, 7, -14),
    },
    // Janela do navegador à frente; o resto recua para a direita
    public: {
      result: pose(75.6, 63.4, 0.78, 4, 0.4, 3, -10),
      public: pose(40, 50, 1.18, 7, 0, 0, 6),
      xlsx: pose(70.3, 21.8, 0.55, 1, 0.45, -4, -8),
      pdf: pose(81, 30, 0.66, 3, 0.42, 3, -10),
      docx: pose(91, 32, 0.58, 2, 0.45, 7, -14),
    },
    // Folhas em leque: PDF no centro e à frente, XLSX à esquerda, DOCX à direita
    reports: {
      result: pose(44, 86, 0.6, 1, 0.5, 2, -6),
      public: pose(13, 21, 0.55, 0, 0.55, 3, 18),
      xlsx: pose(13, 50, 0.84, 5, 0.04, -6, 12),
      pdf: pose(49, 47, 0.98, 7, 0, 0, 0),
      docx: pose(84, 50, 0.9, 6, 0.04, 6, -8),
    },
  },
};
