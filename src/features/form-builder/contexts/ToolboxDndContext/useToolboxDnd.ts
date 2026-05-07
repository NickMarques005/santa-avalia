import { useContext } from "react";
import { ToolboxDndContext } from "./ToolboxDndContext";

export const useToolboxDnd = () => {
  const context = useContext(ToolboxDndContext);

  if (!context) {
    throw new Error("useToolboxDnd must be used within ToolboxDndProvider");
  }

  return context;
};
