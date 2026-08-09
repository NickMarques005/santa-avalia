import { FormStatus } from "@/features/form/types/form.types";
import { CompactCollaborator } from "@/features/user/types/user.types";
import { Placement } from "@floating-ui/react";
import { RefObject } from "react";

export interface EventFormContentPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: RefObject<HTMLElement | null>;
  formImage?: string;
  formTitle?: string;
  formDescription?: string;
  eventName?: string;
  eventDate?: Date | string;
  eventImage?: string;
  eventLocation?: string;
  projectName?: string;
  projectImage?: string;
  activeCollaborators?: CompactCollaborator[];
  questionsCount?: number;
  responsesCount?: number;
  status: FormStatus;
  createdAt: Date | string;
  updatedAt: Date | string;
  placement?: Placement;
}
