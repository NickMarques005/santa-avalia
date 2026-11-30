import type { EventSession, UpdateEventSessionPayload } from "@/features/events/subfeatures/edit/types/session/event-session.types";
import type { ResolvedSessionFields } from "../../helpers/resolveSessionDisplayFields.helper";

export interface EditSessionInfoPopoverProps {
  session: EventSession;
  resolved: ResolvedSessionFields;
  onSave: (patch: UpdateEventSessionPayload) => void;
  isSaving?: boolean;
  toggleClassName?: string;
  onOpen?: () => void;
  onClose?: () => void;
}
