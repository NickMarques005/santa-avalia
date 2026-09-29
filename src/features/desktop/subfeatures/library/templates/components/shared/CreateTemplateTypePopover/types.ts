import { RefObject } from "react";
import { TemplatesTabType } from "@/features/templates/constants/desktopTemplatesTab.options";

export interface CreateTemplateTypePopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLElement | null>;
  onSelect: (type: TemplatesTabType) => void;
}
