import { FullEventSettingsSchemaType } from "@/features/events/constants/editEventSchema";
import { UseFormReturn } from "react-hook-form";

export interface EditEventSettingsContextValue {
  methods: UseFormReturn<FullEventSettingsSchemaType>;
}

export interface EditEventSettingsProviderProps {
  initialSettings?: Partial<FullEventSettingsSchemaType>;
  children: React.ReactNode;
}