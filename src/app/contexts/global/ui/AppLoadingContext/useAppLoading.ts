import { useContext } from "react";
import { AppLoadingContext } from "./AppLoadingContext";

export const useAppLoading = () => {
  const context = useContext(AppLoadingContext);

  if (!context) {
    throw new Error(
      "useAppLoading deve ser usado dentro de AppLoadingProvider"
    );
  }

  return context;
};