import { EventPermissionPreset } from "@/shared/types/event/event.permissions.types";

export interface EventPermissionPresetSelectProps {
  value?: EventPermissionPreset;
  onChange?: (value: EventPermissionPreset) => void;
  disabled?: boolean;
}