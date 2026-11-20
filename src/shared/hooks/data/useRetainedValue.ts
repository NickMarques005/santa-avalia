import { useRef } from "react";
import { replaceEqualDeep } from "@tanstack/react-query";

/**
 * Segura o último valor definido enquanto o atual é `undefined` (ex: contagens
 * em `meta` de uma query cuja chave mudou e ainda está carregando). Quando o
 * novo valor chega igual ao anterior, devolve a mesma referência — só muda o
 * que de fato mudou.
 */
export function useRetainedValue<T>(value: T | undefined): T | undefined {
  const ref = useRef<T | undefined>(undefined);
  if (value !== undefined) ref.current = replaceEqualDeep(ref.current, value);
  return ref.current;
}
