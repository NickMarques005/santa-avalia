import { FormStatus } from "@/features/form/types/form.types";
import { Placement } from "@floating-ui/react";
import { RefObject } from "react";

export interface SingleFormContentPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: RefObject<HTMLElement | null>;
  formImage?: string;
  formTitle?: string;
  formDescription?: string;
  createdAt: Date | string;
  updatedAt: Date | string;
  questionsCount?: number;
  responsesCount?: number;
  status: FormStatus;
  placement?: Placement;
  onEdit?: () => void;
}