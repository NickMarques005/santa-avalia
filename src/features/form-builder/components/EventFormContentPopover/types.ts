import { FormStatus } from "@/shared/types/features/form/form.types";
import { CompactCollaborator } from "@/shared/types/user/user.types";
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
