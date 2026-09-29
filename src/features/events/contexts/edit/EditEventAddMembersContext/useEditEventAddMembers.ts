import { useContext } from "react";
import { EditEventAddMembersContext } from "./EditEventAddMembersContext";

export const useEditEventAddMembers = () => {
  const context = useContext(EditEventAddMembersContext);
  if (!context) {
    throw new Error(
      "useEditEventAddMembers deve ser usado dentro de EditEventAddMembersProvider",
    );
  }
  return context;
};
