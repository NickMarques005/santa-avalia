import React, { useState, useMemo } from "react";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import Button from "@/shared/components/controls/toggle/button/Button";
import ShortcutKeys from "../../../ShortcutKeys";
import styles from "./BuilderShortcutsFloatingPanel.module.scss";
import { BUILDER_SHORTCUTS_DATA } from "../../../../constants/builder-shortcut-data";
import { Shortcut } from "@/shared/types/bind-input/shortcut.types";
import { BuilderShortcutsFloatingPanelProps } from "./types";

import { LuGraduationCap, LuX } from "react-icons/lu";

const BuilderShortcutsFloatingPanel: React.FC<
  BuilderShortcutsFloatingPanelProps
> = ({ isOpen, onClose, onStartTutorial }) => {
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

  const renderShortcut = (shortcut: Shortcut, index: number) => (
    <div key={index} className={styles.shortcutRow}>
      <span className={styles.actionLabel}>{shortcut.actionLabel}</span>
      <ShortcutKeys keys={shortcut.keys} className={styles.keysContainer} />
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
            <Button
              variant="outline"
              scheme="neutral"
              size="sm"
              leftIcon={LuGraduationCap}
              onClick={onStartTutorial}
            >
              Modo tutorial
            </Button>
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
