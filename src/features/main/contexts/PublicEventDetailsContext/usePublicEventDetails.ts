import { useContext } from "react";
import { PublicEventDetailsContext } from "./PublicEventDetailsContext";

export const usePublicEventDetails = () => {
  const ctx = useContext(PublicEventDetailsContext);
  if (!ctx)
    throw new Error(
      "usePublicEventDetails deve ser usado dentro de PublicEventDetailsProvider"
    );
  return ctx;
};