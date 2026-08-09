import { useRef } from "react";

type MethodMap = Record<string, (...args: never[]) => unknown>;

export function useImperativeRef<T extends MethodMap>() {
  const ref = useRef<T | null>(null);

  const call = <K extends keyof T>(
    method: K,
    ...args: Parameters<T[K]>
  ): ReturnType<T[K]> | undefined => {
    const fn = ref.current?.[method];
    if (typeof fn === "function") {
      return fn(...args) as ReturnType<T[K]>;
    }
    return undefined;
  };

  return { ref, call };
}
