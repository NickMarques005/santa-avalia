import { useState, useRef, useEffect } from "react";
import clsx from "clsx";
import styles from "./BaseMobileNavSidebar.module.scss";
import type { BaseMobileNavSidebarProps } from "./types";
import MobileNavSection from "./components/MobileNavSection";
import { LuChevronDown, LuMenu, LuX } from "react-icons/lu";
const BaseMobileNavSidebar = ({
  sections,
  variant = "subtle",
  className,
}: BaseMobileNavSidebarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const close = () => setIsOpen(false);
  const toggle = () => setIsOpen((prev) => !prev);

  // Fecha ao clicar fora do container
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        close();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Fecha ao pressionar Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);
  return (
    <div
      ref={containerRef}
      className={clsx(
        styles.wrapper,
        {
          [styles.wrapperOpen]: isOpen,
        },
        className,
      )}
    >
      {/* Trigger sticky */}
      <button
        className={styles.trigger}
        onClick={toggle}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Fechar navegação" : "Abrir navegação"}
      >
        <span className={styles.triggerLeft}>
          <LuMenu size={18} color="currentColor" />
          <span className={styles.triggerLabel}>Menu Docs</span>
        </span>
        {isOpen ? (
          <LuX color="currentColor" />
        ) : (
          <LuChevronDown color="currentColor" />
        )}
      </button>

      {/* Dropdown nav — position absolute abaixo do trigger */}
      {isOpen && (
        <>
          {/* Backdrop para fechar ao clicar fora */}
          <div className={styles.backdrop} onClick={close} aria-hidden />

          <nav
            className={styles.dropdown}
            aria-label="Navegação da documentação"
          >
            {sections.map((section) => (
              <MobileNavSection
                key={section.title}
                section={section}
                variant={variant}
                onNavigate={close}
              />
            ))}
          </nav>
        </>
      )}
    </div>
  );
};
export default BaseMobileNavSidebar;
