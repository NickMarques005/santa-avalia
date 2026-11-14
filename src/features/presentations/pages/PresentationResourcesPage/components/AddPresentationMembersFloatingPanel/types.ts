export interface AddPresentationMembersFloatingPanelProps {
  presentationId: string;
  // Quem já participa aparece na busca como "Já adicionado" (não some, senão parece que a busca falhou).
  participantIds: string[];
  isOpen: boolean;
  onClose: () => void;
}
