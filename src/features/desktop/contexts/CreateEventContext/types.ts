import { UseFormReturn } from "react-hook-form";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";
import { EventMember } from "@/shared/types/features/event/event.types";

export interface CreateEventFormContextValue {
  methods: UseFormReturn<CreateEventFormValues>;
  localMembersAdded: EventMember[];
  handleAddLocalMember: (member: EventMember) => void;
  handleAddLocalMembers: (members: EventMember[]) => void;
  handleRemoveLocalMember: (id: string) => void;
  resetForm: () => void;
  requestClose: () => void;
  performCloseDirectly: () => void;
  hasUnsavedChanges: boolean;
}
