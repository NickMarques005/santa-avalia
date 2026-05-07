import { useContext } from "react";
import { CurrentBuildFormContext } from "./CurrentBuildFormContext";
import { CurrentBuildFormContextValue } from "./types";

export const useCurrentBuildForm = (): CurrentBuildFormContextValue => {
  const ctx = useContext(CurrentBuildFormContext);
  if (!ctx) {
    throw new Error("useCurrentBuildForm must be used within a CurrentBuildFormProvider");
  }
  return ctx;
};