import { useRef } from "react";
import { useInView } from "framer-motion";

// Entrada das seções da landing: vira "done" uma vez, quando o topo da seção
// passa de ~80% da altura da tela. O CSS (mixin landing-reveal) faz o resto
export const useReveal = <T extends Element = HTMLElement>() => {
  const ref = useRef<T>(null);
  const isRevealed = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  return { ref, "data-reveal": isRevealed ? "done" : "pending" } as const;
};
