import React, { useState } from "react";
import { LuX, LuDownload } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import { XLSX_THEME_LIST } from "@/shared/lib/export/themes/xlsxThemes";
import type { ChooseExportThemeFloatingPanelProps } from "./types";
import styles from "./ChooseExportThemeFloatingPanel.module.scss";
import { XlsxThemeId } from "@/shared/lib/export/types";

const ChooseExportThemeFloatingPanel: React.FC<
  ChooseExportThemeFloatingPanelProps
> = ({
  isOpen,
  onClose,
  onConfirm,
  isExporting = false,
  initialTheme = "none",
}) => {
  const [selected, setSelected] = useState<XlsxThemeId>(initialTheme);

  const handleConfirm = () => {
    onConfirm(selected);
  };

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={isExporting ? undefined : onClose}
      size="sm"
      hasOverlay
      overlayDismissible={!isExporting}
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <h3 className={styles.headerTitle}>Exportar planilha</h3>
          <IconToggleButton
            icon={LuX}
            ariaLabel="Fechar"
            disabled={isExporting}
            onClick={onClose}
            scheme="neutral"
            variant="ghost"
            iconSize={20}
          />
        </div>

        <div className={styles.body}>
          <p className={styles.label}>Escolha o tema visual da tabela</p>

          <div className={styles.themeGrid}>
            {XLSX_THEME_LIST.map((theme) => (
              <button
                key={theme.id}
                type="button"
                style={{ "--theme-pill-color": theme.previewColor } as React.CSSProperties}
                className={`${styles.themeOption} ${selected === theme.id ? styles.themeOptionActive : ""}`}
                onClick={() => setSelected(theme.id)}
                disabled={isExporting}
                aria-pressed={selected === theme.id}
              >
                <span
                  className={styles.themePreview}
                  style={{ background: theme.previewColor }}
                  aria-hidden
                />
                <span className={styles.themeLabel}>{theme.label}</span>
              </button>
            ))}
          </div>

          {/* Preview visual da linha de cabeçalho */}
          <div className={styles.previewBlock}>
            <div
              className={styles.previewHeader}
              style={{
                background: `#${XLSX_THEME_LIST.find((t) => t.id === selected)?.headerBg ?? "374151"}`,
                color: `#${XLSX_THEME_LIST.find((t) => t.id === selected)?.headerText ?? "FFFFFF"}`,
              }}
            >
              <span>Nome</span>
              <span>E-mail</span>
              <span>Cargo</span>
              <span>Status</span>
            </div>
            <div
              className={styles.previewRow}
              style={{
                background: "#FFFFFF",
              }}
            >
              <span>Usuário 1</span>
              <span>usuario001@email.com</span>
              <span>Avaliador</span>
              <span>Ativo</span>
            </div>
            <div
              className={styles.previewRow}
              style={{
                background: `#${XLSX_THEME_LIST.find((t) => t.id === selected)?.rowAltBg ?? "F9FAFB"}`,
              }}
            >
              <span>Usuário 2</span>
              <span>usuario002@email.com</span>
              <span>Admin</span>
              <span>Ativo</span>
            </div>
          </div>
        </div>

        <BaseDivider margin="0" />

        <div className={styles.actions}>
          <Button
            type="button"
            onClick={onClose}
            disabled={isExporting}
            size="md"
            radius="pill"
            scheme="neutral"
            variant="outline"
          >
            Cancelar
          </Button>
          <Button
            type="button"
            onClick={handleConfirm}
            loading={isExporting}
            loadingText="Exportando..."
            size="md"
            radius="pill"
            scheme="primary"
            variant="filled"
            leftIcon={LuDownload}
          >
            Exportar
          </Button>
        </div>
      </div>
    </BaseFloatingPanel>
  );
};

export default ChooseExportThemeFloatingPanel;
