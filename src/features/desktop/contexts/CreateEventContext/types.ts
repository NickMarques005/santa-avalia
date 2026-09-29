import { UseFormReturn } from "react-hook-form";
import { ChangeEvent } from "react";
import { CreateEventFormValues } from "@/features/events/constants/createEventSchema";
import { EventMember } from "@/features/events/types/event.types";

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
  // Imagem do evento — vive aqui (não em BasicInfoSection) porque a seção
  // desmonta/remonta a cada troca de aba; o provider não.
  imagePreviewUrl: string | null;
  imageUploading: boolean;
  handleSelectImage: (e: ChangeEvent<HTMLInputElement>) => void;
  handleRemoveImage: () => Promise<void>;
}
