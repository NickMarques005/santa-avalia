import { AutoSaveStatus, FormResponses, FormScoringData } from "@/shared/types/features/form/form.response.types";

export interface AutoSaveContextValue {
  isEnabled: boolean;
  status: AutoSaveStatus;
  lastSavedAt: string | null;
  forceSave: () => Promise<void>;
}

export interface AutoSaveProviderProps {
  isEnabled: boolean;
  onSave: (responses: FormResponses, scoringData?: FormScoringData) => Promise<void>;
  debounceMs?: number;
  children: React.ReactNode;
}