import React from "react";
import clsx from "clsx";
import { useCanHover } from "@/shared/hooks/ui/useCanHover";
import { CONTROL_ICON_SIZE } from "@/shared/constants/controls/control-size.constants";
import styles from "./HoverExpandButton.module.scss";
import { HoverExpandButtonProps } from "./types";

// Botão compacto (só ícone) por padrão, que se expande pra revelar o
// `label` quando o card/pai é sobrevoado — em vez de competir por espaço
// horizontal com o texto ao lado (ex: título/descrição de um card de
// template ficando truncado). Em telas touch (sem hover real, ver
// useCanHover) o botão fica sempre no estado colapsado: nesse caso o
// próprio ícone já é a affordance, sem depender de um gesto de hover que
// não existe nessas telas.
//
// O label continua no DOM mesmo colapsado (só visualmente escondido via
// max-width/opacity), então leitores de tela sempre têm o texto completo.
const HoverExpandButton = React.forwardRef<
  HTMLButtonElement,
  HoverExpandButtonProps
>(
  (
    {
      icon: Icon,
      label,
      onClick,
      scheme = "primary",
      variant = "outline",
      size = "xs",
      disabled = false,
      expandOnHover = true,
      className,
      type = "button",
      ...rest
    },
    ref,
  ) => {
    const canHover = useCanHover();
    const isExpandable = expandOnHover && canHover;

    return (
      <button
        ref={ref}
        type={type}
        onClick={onClick}
        disabled={disabled}
        aria-disabled={disabled}
        className={clsx(
          styles.button,
          styles[`scheme-${scheme}`],
          styles[`variant-${variant}`],
          styles[`size-${size}`],
          isExpandable && styles.expandable,
          className,
        )}
        {...rest}
      >
        <span
          className={styles.icon}
          aria-hidden="true"
          style={
            {
              "--icon-visual-size": `${CONTROL_ICON_SIZE[size]}px`,
            } as React.CSSProperties
          }
        >
          <Icon size={CONTROL_ICON_SIZE[size]} />
        </span>
        <span className={styles.label}>{label}</span>
      </button>
    );
  },
);

HoverExpandButton.displayName = "HoverExpandButton";

export default HoverExpandButton;
