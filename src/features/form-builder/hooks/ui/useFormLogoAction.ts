import { useCallback, useMemo } from "react";
import { useFormPopovers } from "../../contexts/FormPopoversContext";
import { useCurrentBuildForm } from "../../contexts/CurrentBuildFormContext";

export const useFormLogoAction = () => {
  const { currentForm } = useCurrentBuildForm();
  const { singleFormPopover, eventFormPopover } = useFormPopovers();

  const handleLogoClick = useCallback(() => {
    if (!currentForm) return;

    if (currentForm.type === "single") {
      singleFormPopover.toggle();
    } else if (currentForm.type === "event") {
      eventFormPopover.toggle();
    }
  }, [currentForm, singleFormPopover, eventFormPopover]);

  const getLogoRef = useCallback(() => {
    if (!currentForm) return undefined;

    return currentForm.type === "single"
      ? singleFormPopover.ref
      : eventFormPopover.ref;
  }, [currentForm, singleFormPopover, eventFormPopover]);

  const toggleActive: boolean = useMemo(() => {
    if (!currentForm) return false;

    if (currentForm.type === "single") {
      return singleFormPopover.isOpen;
    } else if (currentForm.type === "event") {
      return eventFormPopover.isOpen;
    } else {
      return false;
    }
  }, [currentForm, singleFormPopover, eventFormPopover]);

  return {
    handleLogoClick,
    getLogoRef,
    toggleActive
  };
};
