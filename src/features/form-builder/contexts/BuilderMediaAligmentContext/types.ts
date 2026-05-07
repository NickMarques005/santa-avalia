import { ReactNode } from "react";
import { UIHorizontalAlignment } from "@/shared/types/ui/placement.types";

export interface BuilderMediaAlignmentContextValue {
  // Alinhamento de mídia
  alignMediaLeft: () => void;
  alignMediaCenter: () => void;
  alignMediaRight: () => void;
  alignMedia: (alignment: UIHorizontalAlignment) => void;

  // Estado atual
  canAlignMedia: boolean;
  currentAlignment: UIHorizontalAlignment | null;
}

export interface BuilderMediaAlignmentProviderProps {
  children: ReactNode;
}
