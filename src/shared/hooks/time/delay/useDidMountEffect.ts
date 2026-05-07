import { useEffect, useRef } from "react";

/**
 * Igual useEffect, mas não executa no mount — só nas atualizações seguintes.
 */
export function useDidMountEffect(
  effect: React.EffectCallback,
  deps: React.DependencyList
) {
  const isMounted = useRef(false);

  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true;
      return;
    }
    return effect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}