import { CompactCollaborator } from "@/features/user/types/user.types";

export interface CollaboratorsSectionProps {
  collaborators?: CompactCollaborator[];
  maxVisible?: number;
  avatarSize?: number;
}