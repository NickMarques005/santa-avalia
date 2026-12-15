import React from "react";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import styles from "./ThemeSidebarHeader.module.scss";
import { ThemeSidebarHeaderProps } from "./types";
import { LuPalette, LuX } from "react-icons/lu";

const ThemeSidebarHeader: React.FC<ThemeSidebarHeaderProps> = ({
  onClose,
  presence,
}) => {
  return (
    <div className={styles.header}>
      <div className={styles.topRow}>
        <div className={styles.titleWrapper}>
          <div className={styles.iconBadge}>
            <LuPalette size={24} color="currentColor" />
          </div>
          <div className={styles.textContent}>
            <h3 className={styles.title}>Personalizar Tema</h3>
            <p className={styles.subtitle}>Escolha o tema do seu formulário</p>
          </div>
        </div>

        <IconToggleButton
          icon={LuX}
          iconSize={20}
          ariaLabel="Fechar painel de tema"
          onClick={onClose}
          variant="ghost"
          scheme={"neutral"}
          radius="circle"
          size="sm"
          className={styles.closeButton}
        />
      </div>

      {presence && <div className={styles.presenceRow}>{presence}</div>}
    </div>
  );
};

export default ThemeSidebarHeader;
