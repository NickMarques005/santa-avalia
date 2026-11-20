import { AcademicEvent } from "@/features/events/types/event.types";
import { FormDataSlice } from "@/app/stores/form-builder/types";

export interface CurrentBuildFormContextValue {
  formId: string | null;
  currentForm: FormDataSlice | null;
  relatedEvent: AcademicEvent | null;
  isLoading: boolean;
  isLoadingRelated: boolean;
  error: Error | null;
  updateFormTitle: (title: string) => Promise<void>;
  updateFormDescription: (description: string) => Promise<void>;
  lastSavedAt: string | null;
}

export interface CurrentBuildFormProviderProps {
  children: React.ReactNode;
}
