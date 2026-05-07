import { FullEventSettingsSchemaType } from "@/shared/constants/validations/event/edit/editEventSchema";
import { UseFormReturn } from "react-hook-form";

export interface EditEventSettingsContextValue {
  methods: UseFormReturn<FullEventSettingsSchemaType>;
}

export interface EditEventSettingsProviderProps {
  initialSettings?: Partial<FullEventSettingsSchemaType>;
  children: React.ReactNode;
}