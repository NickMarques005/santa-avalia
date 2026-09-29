import React from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import styles from "./DnDMobilePanel.module.scss";
import { DnDMobilePanelProps } from "./types";

const SLIDE_SPRING = { type: "spring", stiffness: 260, damping: 30 } as const;

// "slide" anima a altura de verdade (não clip-path) — em position="sticky"
// esse painel é um item de fluxo normal na coluna mobile (`.editLayout` em
// flex-direction: column abaixo do breakpoint), então só uma altura real
// faz o irmão acima/abaixo reflow em sincronia com a entrada/saída, em vez
// de ficar no tamanho antigo até o desmonte (mesmo raciocínio do
// DndSidePanel). Também não tem o problema do transform anterior
// (translateY pra fora da própria caixa, contado como overflow vertical
// do documento): a caixa realmente é aquele tamanho a cada frame. O eixo
// (cresce a partir de cima ou de baixo) já vem de graça do `top: 0`/
// `bottom: 0` do canto (ver .top/.bottom no scss) — não precisa entrar no
// cálculo aqui. "fade" é a alternativa sem reflow.
function buildMotionVariants(heightVh: number) {
  return {
    slide: {
      initial: { height: "0vh", opacity: 0 },
      animate: { height: `${heightVh}vh`, opacity: 1 },
      exit: { height: "0vh", opacity: 0 },
    },
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
  } as const;
}

// Equivalente mobile do DndSidePanel — em telas estreitas não há espaço
// pra uma coluna lateral, então esse painel ocupa uma faixa horizontal
// presa a um canto da tela (ver DnDPanelWrapper, que escolhe entre os
// dois pelo breakpoint).
const DnDMobilePanel: React.FC<DnDMobilePanelProps> = ({
  open,
  onClose,
  title,
  subtitle,
  icon,
  className,
  children,
  corner = "bottom",
  position = "fixed",
  heightVh = 36,
  motionVariant = "slide",
}) => {
  const panelStyle = { height: `${heightVh}vh` };

  // Largura à parte já é 100% (`.panel`), então só a altura precisa ficar
  // travada no valor final — evita que o header/título reflowe enquanto o
  // container anima; o excesso é cortado pelo overflow:hidden do .panel.
  const content = (
    <div className={styles.panelInner} style={{ height: `${heightVh}vh` }}>
      <FloatingPanelHeader
        title={title}
        subtitle={subtitle}
        icon={icon}
        onClose={onClose}
        size="sm"
        closeButtonVariant={"ghost"}
      />
      <div className={styles.body}>{children}</div>
    </div>
  );

  if (motionVariant === "none") {
    if (!open) return null;
    return (
      <div
        className={clsx(styles.panel, styles[position], styles[corner], className)}
        style={panelStyle}
      >
        {content}
      </div>
    );
  }

  const variant = buildMotionVariants(heightVh)[motionVariant];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={clsx(styles.panel, styles[position], styles[corner], className)}
          style={panelStyle}
          initial={variant.initial}
          animate={variant.animate}
          exit={variant.exit}
          transition={SLIDE_SPRING}
        >
          {content}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DnDMobilePanel;
