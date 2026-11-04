import { useContext } from "react";
import { EventRoomContext } from "./EventRoomContext";

export const useEventRoom = () => {
  const context = useContext(EventRoomContext);

  if (!context) {
    throw new Error("useEventRoom deve ser usado dentro de EventRoomProvider");
  }

  return context;
};
