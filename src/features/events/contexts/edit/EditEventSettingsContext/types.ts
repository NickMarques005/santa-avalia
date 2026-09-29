import { UseFormReturn } from "react-hook-form";
import { EventSettings } from "@/features/events/types/event.settings.types";

export interface EditEventSettingsContextValue {
  methods: UseFormReturn<EventSettings>;
  save: () => Promise<void>;
  cancel: () => void;
  isSaving: boolean;
  isDirty: boolean;
  canManageSettings: boolean;
}

export interface EditEventSettingsProviderProps {
  children: React.ReactNode;
}
