import React from "react";
import clsx from "clsx";
import type { IconType } from "react-icons";
import type { Placement } from "@floating-ui/react";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import styles from "./LiveHeaderPopoverShell.module.scss";

interface LiveHeaderPopoverShellProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLElement | null>;
  icon: IconType;
  eyebrow: string;
  title: React.ReactNode;
  // linha secundária abaixo do título (ex: "Próxima: 14h00 - 16h00")
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  placement?: Placement;
  maxWidth?: number;
  className?: string;
}

// Casca comum dos popovers de detalhe do header ao vivo (sessão, tempo,
// progresso): cabeçalho com ícone + eyebrow + título, corpo livre e rodapé
// opcional. Fica clara (branca) — os popovers flutuam sobre a página, não
// sobre o fundo escuro do header.
const LiveHeaderPopoverShell: React.FC<LiveHeaderPopoverShellProps> = ({
  isOpen,
  onClose,
  triggerRef,
  icon: Icon,
  eyebrow,
  title,
  subtitle,
  children,
  footer,
  placement = "bottom-start",
  maxWidth = 340,
  className,
}) => (
  <BasePopover
    isOpen={isOpen}
    onClose={onClose}
    triggerRef={triggerRef}
    placement={placement}
    maxWidth={maxWidth}
    className={clsx(styles.popover, className)}
  >
    <div className={styles.header}>
      <span className={styles.iconTile} aria-hidden="true">
        <Icon size={18} />
      </span>
      <div className={styles.headerText}>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <span className={styles.title}>{title}</span>
        {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      </div>
    </div>

    {children}

    {/* ButtonLink não repassa onClick — o clique no <a> borbulha até aqui e
        fecha o popover (o header persiste entre as abas, então ele não
        desmontaria sozinho ao navegar). */}
    {footer && (
      <div className={styles.footer} onClick={onClose}>
        {footer}
      </div>
    )}
  </BasePopover>
);

export default LiveHeaderPopoverShell;
