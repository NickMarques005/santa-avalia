import { useContext } from "react";
import { PublicProjectDetailsContext } from "./PublicProjectDetailsContext";

export const usePublicProjectDetails = () => {
  const ctx = useContext(PublicProjectDetailsContext);
  if (!ctx)
    throw new Error(
      "usePublicProjectDetails deve ser usado dentro de PublicProjectDetailsProvider"
    );
  return ctx;
};