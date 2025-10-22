import { useEffect, useRef, useState } from "react";

export function useResizeObserver<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [rect, setRect] = useState<DOMRect | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    // read initial
    setRect(el.getBoundingClientRect());

    const ro = new ResizeObserver((entries) => {
      const e = entries[0];
      if (!e) return;
      setRect(e.contentRect as DOMRect);
    });

    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);

  return { ref, rect };
}