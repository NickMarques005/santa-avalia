import { EventPermissionPreset } from "@/features/events/types/event.permissions.types";

export interface EventPermissionPresetSelectProps {
  value?: EventPermissionPreset;
  onChange?: (value: EventPermissionPreset) => void;
  disabled?: boolean;
}