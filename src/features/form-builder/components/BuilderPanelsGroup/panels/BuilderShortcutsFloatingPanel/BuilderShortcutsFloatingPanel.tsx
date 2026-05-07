import React, { useState, useMemo } from "react";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import styles from "./BuilderShortcutsFloatingPanel.module.scss";
import { BUILDER_SHORTCUTS_DATA } from "../../../../constants/builder-shortcut-data";
import { Shortcut } from "@/shared/types/bind-input/shortcut.types";
import { BuilderShortcutsFloatingPanelProps } from "./types";

// Mapeamento de teclas para ícones de setas
import {
  LuArrowDown,
  LuArrowLeft,
  LuArrowRight,
  LuArrowUp,
  LuPlus,
  LuX,
} from "react-icons/lu";
import { IconType } from "react-icons";

const ARROW_KEY_ICONS: Record<string, IconType> = {
  "↑": LuArrowUp,
  "↓": LuArrowDown,
  "←": LuArrowLeft,
  "→": LuArrowRight,
};

const BuilderShortcutsFloatingPanel: React.FC<
  BuilderShortcutsFloatingPanelProps
> = ({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredGroups = useMemo(() => {
    if (!searchQuery.trim()) return BUILDER_SHORTCUTS_DATA;
    const query = searchQuery.toLowerCase();

    return BUILDER_SHORTCUTS_DATA.map((group) => ({
      ...group,
      shortcuts: group.shortcuts.filter(
        (shortcut) =>
          shortcut.actionLabel.toLowerCase().includes(query) ||
          shortcut.keys.some((key) => key.toLowerCase().includes(query)),
      ),
    })).filter((group) => group.shortcuts.length > 0);
  }, [searchQuery]);

  const hasResults = filteredGroups.length > 0;

  const isArrowKey = (key: string): boolean => {
    return key in ARROW_KEY_ICONS;
  };

  const renderKeyContent = (key: string) => {
    if (isArrowKey(key)) {
      const IconComponent = ARROW_KEY_ICONS[key];
      return IconComponent ? <IconComponent size={12} color="#3c4043" /> : key;
    }
    return key;
  };

  const renderShortcutKeys = (keys: string[]) => (
    <div className={styles.keysContainer}>
      {keys.map((key, index) => (
        <React.Fragment key={index}>
          <kbd
            className={`${styles.key} ${isArrowKey(key) ? styles.arrowKey : ""}`}
          >
            {renderKeyContent(key)}
          </kbd>
          {index < keys.length - 1 && (
            <LuPlus size={12} className={styles.plus} color="currentColor" />
          )}
        </React.Fragment>
      ))}
    </div>
  );

  const renderShortcut = (shortcut: Shortcut, index: number) => (
    <div key={index} className={styles.shortcutRow}>
      <span className={styles.actionLabel}>{shortcut.actionLabel}</span>
      {renderShortcutKeys(shortcut.keys)}
    </div>
  );

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      maxHeight="85vh"
      minHeight="85vh"
      className={styles.customPanel}
      contentClassName={styles.customPanelContent}
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.titleContainer}>
            <h2 className={styles.title}>Atalhos do Teclado</h2>
          </div>
          <div className={styles.closeContainer}>
            <IconToggleButton
              icon={LuX}
              iconSize={20}
              ariaLabel="Fechar"
              onClick={onClose}
              variant="glass"
              radius="circle"
            />
          </div>
        </header>

        <div className={styles.searchRow}>
          <SearchDynamicInputField
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Buscar atalhos..."
            variant="outlined"
            inputSize="md"
            showClear
            clearButtonAriaLabel="Limpar busca"
          />
        </div>

        <div className={styles.shortcutList}>
          {!hasResults && (
            <div className={styles.noResults}>
              <p>Não há resultados para "{searchQuery}"</p>
            </div>
          )}

          {hasResults &&
            filteredGroups.map((group, groupIndex) => (
              <div key={groupIndex} className={styles.categorySection}>
                <h3 className={styles.categoryTitle}>{group.categoryLabel}</h3>
                <div className={styles.shortcuts}>
                  {group.shortcuts.map((shortcut, shortcutIndex) =>
                    renderShortcut(shortcut, shortcutIndex),
                  )}
                </div>
              </div>
            ))}
        </div>
      </div>
    </BaseFloatingPanel>
  );
};

export default BuilderShortcutsFloatingPanel;
