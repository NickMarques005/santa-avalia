// Representa uma fonte de dados não salvos
export interface UnsavedDataSource {
  id: string;
  description?: string; // Descrição opcional para debug
  hasUnsavedData: boolean;
}

export interface UnsavedDataContextValue {
  registerSource: (id: string, description?: string) => void;
  unregisterSource: (id: string) => void;
  setUnsavedData: (id: string, hasUnsavedData: boolean) => void;
  hasAnyUnsavedData: () => boolean;
  getUnsavedSources: () => UnsavedDataSource[];
}

export interface UnsavedDataProviderProps {
  children: React.ReactNode;
  enableBrowserWarning?: boolean;
  debug?: boolean;
}