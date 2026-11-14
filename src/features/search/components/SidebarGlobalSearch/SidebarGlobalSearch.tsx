import React, { useCallback, useEffect, useRef } from "react";
import { Menu } from "react-pro-sidebar";
import { LuSearch } from "react-icons/lu";
import HeaderSearchPopover from "@/shared/components/overlay/popover/HeaderSearchPopover";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SidebarToggleMenuItem from "@/shared/components/navigation/sidebar/sub-components/SidebarToggleMenuItem";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";
import { useGlobalSearchState } from "../../hooks/useGlobalSearchState";
import styles from "./SidebarGlobalSearch.module.scss";

interface SidebarGlobalSearchProps {
  /** Trilho de 80px (App, Admin, Desktop recolhida): vira um item "Buscar" que abre o popover com o campo. */
  collapsed: boolean;
}

const SHORTCUT_HINT =
  typeof navigator !== "undefined" &&
  /Mac|iPhone|iPad/.test(navigator.userAgent)
    ? "⌘K"
    : "Ctrl K";

/**
 * Busca global nas sidebars da área logada, logo abaixo da logo. Expandida: campo escuro de verdade e os
 * resultados abrem à direita. Recolhida: item "Buscar". Ctrl/Cmd+K foca o campo (ou abre o popover).
 */
const SidebarGlobalSearch: React.FC<SidebarGlobalSearchProps> = ({
  collapsed,
}) => {
  const search = useGlobalSearchState();
  const { isOpen, open, close, toggle, triggerRef, ref } = useGenericToggle(
    false,
    "sidebar-global-search",
  );
  const fieldRef = useRef<HTMLDivElement | null>(null);
  // Callback estável: um ref inline muda a cada render, o React chama null/elemento de novo e o store re-renderiza em loop.
  const setFieldRef = useCallback(
    (element: HTMLDivElement | null) => {
      fieldRef.current = element;
      ref(element);
    },
    [ref],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k")
        return;
      event.preventDefault();
      if (collapsed) open();
      else fieldRef.current?.querySelector("input")?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [collapsed, open]);

  if (collapsed) {
    return (
      <>
        <Menu style={{ paddingInline: 8 }}>
          <SidebarToggleMenuItem
            ref={ref}
            item={{
              label: `Buscar (${SHORTCUT_HINT})`,
              icon: LuSearch,
              isPressable: true,
            }}
            collapsed
            isActive={isOpen}
            onClick={toggle}
          />
        </Menu>
        <HeaderSearchPopover
          {...search}
          isOpen={isOpen}
          onClose={close}
          triggerRef={triggerRef}
          placement="right-start"
        />
      </>
    );
  }

  return (
    <div className={styles.field} ref={setFieldRef}>
      <SearchDynamicInputField
        variant="dark"
        inputSize="sm"
        value={search.value}
        onChange={(value) => {
          search.onChange(value);
          open();
        }}
        placeholder="Buscar"
        aria-label={search.placeholder}
        onFocus={open}
        onClick={open}
        onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
          if (event.key !== "Escape") return;
          close();
          event.currentTarget.blur();
        }}
        endAdornment={<kbd className={styles.kbd}>{SHORTCUT_HINT}</kbd>}
      />
      <HeaderSearchPopover
        {...search}
        hideInput
        isOpen={isOpen}
        onClose={close}
        triggerRef={triggerRef}
        placement="right-start"
      />
    </div>
  );
};

export default SidebarGlobalSearch;
