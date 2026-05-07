import { useContext } from "react";
import { ResponseFormResultContextValue } from "./types";
import { ResponseFormResultContext } from "./ResponseFormResultContext";

export const useResponseFormResult = (): ResponseFormResultContextValue => {
  const ctx = useContext(ResponseFormResultContext);
  if (!ctx) {
    throw new Error(
      "useResponseFormResult deve ser usado dentro de ResponseFormResultProvider",
    );
  }
  return ctx;
};