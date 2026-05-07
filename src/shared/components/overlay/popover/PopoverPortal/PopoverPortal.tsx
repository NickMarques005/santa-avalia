import { createPortal } from "react-dom";
import { ReactNode, useEffect, useState } from "react";

type PopoverPortalProps = {
  children: ReactNode;
};

const PopoverPortal = ({ children }: PopoverPortalProps) => {
  const [mounted, setMounted] = useState(false);
  const [portalElement, setPortalElement] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const portalRoot = document.getElementById("popover-root");
    if (portalRoot) {
      setPortalElement(portalRoot);
      setMounted(true);
    }
  }, []);

  if (!mounted || !portalElement) return null;

  return createPortal(children, portalElement);
};

export default PopoverPortal;
