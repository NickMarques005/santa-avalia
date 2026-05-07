import React from "react";
import clsx from "clsx";
import { AnimatePresence } from "framer-motion";
import styles from "./ToolboxSidebarHeader.module.scss";
import SidebarToggleList from "@/shared/components/navigation/sidebar/sub-components/SidebarToggleList";
import SidebarToggle from "@/shared/components/navigation/sidebar/sub-components/SidebarToggle";
import { TbChevronLeft, TbLayoutGrid, TbMenu, TbX } from "react-icons/tb";

interface ToolboxSidebarHeaderProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  onClose?: () => void;
  showControls?: boolean;
}

const toggleVariants = {
  hidden: {
    opacity: 0,
    x: 8,
    transition: {
      duration: 0.18,
    },
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.22,
    },
  },
};

const ToolboxSidebarHeader: React.FC<ToolboxSidebarHeaderProps> = ({
  collapsed,
  onToggleCollapse,
  onClose,
  showControls = false,
}) => {
  return (
    <div className={styles.header}>
      <AnimatePresence>
        {showControls && (
          <SidebarToggleList
            key="toolbox-toggle-list"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={toggleVariants}
            collapsed={!!collapsed}
            className={clsx(collapsed && styles.collapsed)}
            style={{
              pointerEvents: showControls ? "auto" : "none",
            }}
            role="toolbar"
            aria-label="Controles da caixa de ferramentas"
          >
            <SidebarToggle
              onClick={onToggleCollapse}
              ariaLabel={collapsed ? "Expandir painel" : "Recolher painel"}
              ariaPressed={!!collapsed}
              title={collapsed ? "Expandir painel" : "Recolher painel"}
              icon={collapsed ? TbMenu : TbChevronLeft}
            />

            {onClose && (
              <SidebarToggle
                onClick={onClose}
                ariaLabel="Fechar painel"
                ariaPressed={false}
                title="Fechar painel"
                icon={TbX}
              />
            )}
          </SidebarToggleList>
        )}
      </AnimatePresence>
      <div className={styles.content}>
        <div className={styles.titleWrapper}>
          <div className={styles.iconBadge}>
            <TbLayoutGrid size={22} color={"currentColor"} />
          </div>
          {!collapsed && (
            <div className={styles.textContent}>
              <h3 className={styles.title}>Componentes</h3>
              <p className={styles.subtitle}>
                Arraste para adicionar ao formulário
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ToolboxSidebarHeader;
