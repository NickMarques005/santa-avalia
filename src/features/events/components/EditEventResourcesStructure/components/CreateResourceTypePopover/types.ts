import { RefObject } from "react";
import { EventResourceActionType } from "@/features/events/constants/eventResourceActionDropdown.options";

export interface CreateResourceTypePopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLElement | null>;
  onSelect: (type: EventResourceActionType) => void;
}
