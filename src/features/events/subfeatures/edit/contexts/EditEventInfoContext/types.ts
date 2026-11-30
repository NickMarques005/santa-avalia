import { UseFormReturn } from "react-hook-form";
import { ChangeEvent } from "react";
import { EditEventInfoFormValues } from "@/features/events/constants/editEventInfoSchema";

export interface EditEventInfoContextValue {
  methods: UseFormReturn<EditEventInfoFormValues>;
  // Permissão do usuário atual pra editar as informações deste evento —
  // organizador/admin sempre true; demais papéis dependem do preset/roles
  // do evento (ver useEventManagementPermissions).
  canEditEvent: boolean;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  // fecha pedindo confirmação de descarte se houver alterações não salvas
  requestClose: () => void;
  hasUnsavedChanges: boolean;
  // Imagem do evento — vive aqui (não em EditBasicInfoView) porque a view
  // desmonta/remonta a cada troca de aba; o provider não.
  imagePreviewUrl: string | null;
  imageUploading: boolean;
  handleSelectImage: (e: ChangeEvent<HTMLInputElement>) => void;
  handleRemoveImage: () => Promise<void>;
}

export interface EditEventInfoProviderProps {
  children: React.ReactNode;
}
