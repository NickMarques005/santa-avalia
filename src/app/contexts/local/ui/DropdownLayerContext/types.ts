// z-index base que o dropdown deve usar quando não está dentro de nenhum layer especial
export const DEFAULT_DROPDOWN_Z_INDEX = 200;

export interface DropdownLayerContextValue {
  zIndex: number;
}

export interface DropdownLayerProviderProps {
  zIndex: number;
  children: React.ReactNode;
}