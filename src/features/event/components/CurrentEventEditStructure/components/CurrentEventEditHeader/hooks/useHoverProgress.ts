import { useEffect, useState } from "react";
import { useMotionValue, useSpring, type MotionValue } from "framer-motion";

export function useHoverProgress(externalProgress?: MotionValue<number>) {
  const [hovered, setHovered] = useState(false);
  const localRaw = useMotionValue(hovered ? 1 : 0);
  const raw = externalProgress ?? localRaw;
  const progress = useSpring(raw, { stiffness: 180, damping: 22 });

  useEffect(() => {
    try {
      raw.set(hovered ? 1 : 0);
    } catch (err) {
      console.warn("useHoverProgress: raw.set error", err);
    }
  }, [hovered, raw]);

  return { progress, hovered, setHovered };
}
