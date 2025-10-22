import { useEffect, useState } from "react";

export function usePopoverPosition(triggerRef: React.RefObject<HTMLElement>) {
  const [position, setPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (!triggerRef.current) return;

    const rect = triggerRef.current.getBoundingClientRect();
    const top = rect.top + rect.height;
    const left = rect.left;

    setPosition({ top, left });
  }, [triggerRef?.current]);

  return position;
}