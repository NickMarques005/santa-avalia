import { CompactCollaborator } from "@/shared/types/user/user.types";
import { AcademicEvent } from "@/shared/types/features/event/event.types";
import { Project } from "@/shared/types/features/project/project.types";
import { FormDataSlice } from "@/app/stores/form-builder/types";

export interface CurrentBuildFormContextValue {
  formId: string | null;
  currentForm: FormDataSlice | null;
  relatedEvent: AcademicEvent | null;
  relatedProject: Project | null;
  activeCollaborators: CompactCollaborator[];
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
