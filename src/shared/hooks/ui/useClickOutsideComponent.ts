import { useEffect } from "react";

interface useClickOutsideParams {
  componentRef: React.RefObject<HTMLElement | null>;
  triggerRef: React.RefObject<HTMLElement | null>;
  onClickOutside: () => void;
}

export const useClickOutsideComponent = ({
  componentRef,
  triggerRef,
  onClickOutside,
}: useClickOutsideParams) => {
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const clickedOutsideComponent =
        componentRef.current && !componentRef.current.contains(target);
      const clickedOutsideTrigger =
        triggerRef.current && !triggerRef.current.contains(target);

      if (clickedOutsideComponent && clickedOutsideTrigger) {
        onClickOutside();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [componentRef, triggerRef, onClickOutside]);
};