import { useContext } from "react";
import { ViewedProfileContext } from "./ViewedProfileContext";

export const useViewedProfile = () => {
  const context = useContext(ViewedProfileContext);
  if (!context) {
    throw new Error("useViewedProfile deve ser usado dentro de um ViewedProfileProvider.");
  }
  return context;
};