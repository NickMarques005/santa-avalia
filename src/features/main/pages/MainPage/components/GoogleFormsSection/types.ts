import { IllustrationConfig } from "./components/GoogleFormsIllustration/types";

export interface GoogleFormsSectionProps {
  id?: string;
  // Só o playground de desenvolvimento usa: config da ilustração e loop congelado
  illustrationConfig?: IllustrationConfig;
  paused?: boolean;
}
