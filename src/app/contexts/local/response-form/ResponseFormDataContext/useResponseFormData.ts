import { useContext } from "react";
import { ResponseFormDataContext } from "./ResponseFormDataContext";
import { ResponseFormDataContextValue } from "./types";

export const useResponseFormData = (): ResponseFormDataContextValue => {
  const context = useContext(ResponseFormDataContext);
  if (!context) {
    throw new Error("useResponseFormData must be used within a ResponseFormDataProvider");
  }
  return context;
};