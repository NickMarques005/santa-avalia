import { FormStatus } from "@/features/form/types/form.types";
import type { CollaborationActor } from "@/shared/types/collaboration/collaboration.types";
import type { FormPopoverProjectItem } from "@/features/form-builder/hooks/ui/useFormInfoPopovers";
import { Placement } from "@floating-ui/react";
import { RefObject } from "react";

export interface EventFormContentPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: RefObject<HTMLElement | null>;
  formId: string;
  formImage?: string;
  formTitle?: string;
  formDescription?: string;
  eventId?: string;
  eventName?: string;
  eventDate?: Date | string;
  eventImage?: string;
  eventLocation?: string;
  projects?: FormPopoverProjectItem[];
  activeActors?: CollaborationActor[];
  questionsCount?: number;
  responsesCount?: number;
  status: FormStatus;
  createdAt: Date | string;
  updatedAt: Date | string;
  placement?: Placement;
  onEdit?: () => void;
}
