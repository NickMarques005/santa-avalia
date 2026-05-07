import { ProgressConfig } from "@/shared/types/components/progress-bar.types";

export interface BaseLoaderScreenProps {
  message?: string;
  preventInteraction?: boolean;
  children?: React.ReactNode; // Conteúdo customizado
  className?: string;
  progress?: number;
  showProgress?: boolean;
  progressConfig?: ProgressConfig;
}