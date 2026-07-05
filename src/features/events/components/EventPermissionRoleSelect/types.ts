import { EventPermissionPreset } from "@/shared/types/features/event/event.permissions.types";

export interface EventPermissionPresetSelectProps {
  value?: EventPermissionPreset;
  onChange?: (value: EventPermissionPreset) => void;
  disabled?: boolean;
}