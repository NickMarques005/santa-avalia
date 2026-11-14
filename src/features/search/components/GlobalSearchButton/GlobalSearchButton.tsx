import React from "react";
import { LuSearch } from "react-icons/lu";
import HeaderSearchPopover from "@/shared/components/overlay/popover/HeaderSearchPopover";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import type { IconToggleButtonProps } from "@/shared/components/controls/toggle/button/IconToggleButton/types";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";
import { useGlobalSearchState } from "../../hooks/useGlobalSearchState";

type GlobalSearchButtonProps = Pick<IconToggleButtonProps, "variant" | "scheme" | "size" | "iconSize" | "radius" | "style">;

/** Lupa dos headers mobile logados (App, Admin, Desktop): busca no que o usuário pode acessar. */
const GlobalSearchButton: React.FC<GlobalSearchButtonProps> = (buttonProps) => {
  const search = useGlobalSearchState();
  const { isOpen, toggle, close, triggerRef } = useGenericToggle(false, "global-search-button");

  return (
    <>
      <IconToggleButton
        ref={triggerRef as React.RefObject<HTMLButtonElement>}
        icon={LuSearch}
        ariaLabel="Buscar"
        title="Buscar"
        active={isOpen}
        onClick={toggle}
        {...buttonProps}
      />

      <HeaderSearchPopover {...search} isOpen={isOpen} onClose={close} triggerRef={triggerRef} />
    </>
  );
};

export default GlobalSearchButton;
