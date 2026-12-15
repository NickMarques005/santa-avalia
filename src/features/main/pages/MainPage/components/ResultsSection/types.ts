// Artefato que está à frente no palco (estado da section)
export type ArtifactId = "result" | "public" | "reports";

// Peças do palco: os relatórios são três folhas que se movem separadas
export type ArtifactPiece = "result" | "public" | "pdf" | "xlsx" | "docx";

// Pose de uma peça: centro em % do palco, ângulos em graus, escala e
// escurecimento (0 a 1) de quando ela recua
export interface ArtifactPose {
  x: number;
  y: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  scale: number;
  z: number;
  dim: number;
}

export interface StageConfig {
  // Tamanho lógico do palco em px (proporção da composição aprovada)
  width: number;
  height: number;
  // Distância da câmera em px
  perspective: number;
  // Abaixo de 768px o palco é ampliado e as bordas são recortadas
  mobileZoom: number;
  poses: Record<ArtifactId, Record<ArtifactPiece, ArtifactPose>>;
}

export interface ResultsCriterion {
  id: string;
  label: string;
  weight: number;
}

export interface ResultsProject {
  name: string;
  // Nota de cada critério, pelo id do critério
  scores: Record<string, number>;
}

export interface GradedProject extends ResultsProject {
  grade: number;
}

export interface ResultsAward {
  name: string;
  icon: "trophy" | "star" | "ribbon";
  // Nomes dos projetos premiados
  projects: string[];
}

export interface CriterionAverage extends ResultsCriterion {
  average: number;
}

export interface ResultsEvent {
  name: string;
  slug: string;
  evaluators: number;
  scaleMax: number;
}

export interface ResultsSectionProps {
  id?: string;
  // Só o playground de desenvolvimento troca a config e fixa o estado
  stageConfig?: StageConfig;
  forcedActive?: ArtifactId;
}

export interface ResultsStageProps {
  active: ArtifactId;
  config: StageConfig;
  // Toque/clique numa peça seleciona o artefato dela (no mobile a lista fica longe do palco)
  onSelect: (id: ArtifactId) => void;
}
