import { useContext } from "react";
import { MembersCollaborationContext } from "./MembersCollaborationContext";

export const useMembersCollaboration = () => {
  const context = useContext(MembersCollaborationContext);
  if (!context) {
    throw new Error(
      "useMembersCollaboration deve ser usado dentro de MembersCollaborationProvider",
    );
  }
  return context;
};
