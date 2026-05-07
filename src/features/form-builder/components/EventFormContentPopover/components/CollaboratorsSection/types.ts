import { CompactCollaborator } from "@/shared/types/user/user.types";

export interface CollaboratorsSectionProps {
  collaborators?: CompactCollaborator[];
  maxVisible?: number;
  avatarSize?: number;
}