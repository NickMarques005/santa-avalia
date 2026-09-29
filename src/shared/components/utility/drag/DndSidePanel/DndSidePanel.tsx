import React, { useEffect } from "react";
import clsx from "clsx";
import {
  AnimatePresence,
  motion,
  MotionValue,
  useMotionValue,
  useTransform,
} from "framer-motion";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import styles from "./DndSidePanel.module.scss";
import { DndSidePanelProps } from "./types";

const SLIDE_SPRING = { type: "spring", stiffness: 260, damping: 30 } as const;

// "slide" anima a largura de verdade (não um transform nem um clip-path
// puramente visual) — o painel é um item de fluxo normal, irmão flex de
// `.main` (ver SessionsList.module.scss `.editLayout`), então só assim
// `.main` reflow em sincronia com a entrada/saída em vez de ficar no
// tamanho antigo até o painel desmontar de vez (o que parecia um "salto"
// no fim da animação). Width real também não tem o problema do transform
// anterior (`x: "100%"`, que pintava fora da própria caixa e piscava
// scrollbar horizontal): aqui a caixa realmente é aquele tamanho a cada
// frame, então nunca há nada fora dela. O conteúdo interno tem largura
// fixa (.panelInner) pra não reflowar/quebrar linha enquanto o container
// encolhe — o que sobra é só cortado pelo overflow:hidden do .panel.
// "fade" é a alternativa sem reflow (não sincroniza `.main`, só native
// abrir/fechar) pra quando esse reflow não fizer sentido no contexto.
function buildMotionVariants(widthPx: number) {
  return {
    slide: {
      initial: { width: 0, opacity: 0 },
      animate: { width: widthPx, opacity: 1 },
      exit: { width: 0, opacity: 0 },
    },
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
  } as const;
}

// Normaliza `topOffset` (número estático OU MotionValue vindo do header
// animado) numa MotionValue estável — permite usar useTransform sempre,
// sem violar regra de hooks condicionando a chamada ao tipo recebido.
function useResolvedMotionNumber(value: number | MotionValue<number>) {
  const resolved = useMotionValue(typeof value === "number" ? value : value.get());

  useEffect(() => {
    if (typeof value === "number") {
      resolved.set(value);
      return;
    }
    resolved.set(value.get());
    return value.on("change", (v) => resolved.set(v));
  }, [value, resolved]);

  return resolved;
}

const DndSidePanel: React.FC<DndSidePanelProps> = ({
  open,
  onClose,
  title,
  subtitle,
  icon,
  width = "320px",
  className,
  children,
  position = "sticky",
  topOffset = 16,
  bottomOffset = 16,
  rightOffset = 16,
  motionVariant = "slide",
}) => {
  const widthPx = parseInt(width, 10) || 0;
  const topOffsetMotion = useResolvedMotionNumber(topOffset);

  // "fixed" prende às bordas da viewport (top+bottom definem a altura
  // sozinhos). "sticky" fica em fluxo normal, então top/bottom não
  // esticam a caixa sozinhos como fariam em fixed/absolute — precisa de
  // um `height` explícito (não `max-height`) pra: 1) preencher a viewport
  // mesmo com pouco conteúdo (senão o painel encolhe pro tamanho do
  // conteúdo, ficando bem mais baixo que a lista ao lado); 2) travar a
  // altura quando o conteúdo é maior, acionando o scroll interno do .body.
  const panelHeight = useTransform(
    topOffsetMotion,
    (top) => `calc(100vh - ${top}px - ${bottomOffset}px)`,
  );

  const panelStyle =
    position === "fixed"
      ? {
          flexGrow: 0,
          flexShrink: 0,
          width: widthPx,
          top: topOffsetMotion,
          bottom: bottomOffset,
          right: rightOffset,
        }
      : {
          flexGrow: 0,
          flexShrink: 0,
          width: widthPx,
          top: topOffsetMotion,
          height: panelHeight,
        };

  const content = (
    <div className={styles.panelInner} style={{ width: widthPx }}>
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

  // motion.div mesmo sem transição — `top`/`height` continuam MotionValue
  // (o header animado não para de encolher só porque a entrada/saída do
  // painel não anima); um <div> comum "congelaria" esses valores no que
  // eles eram no primeiro render.
  if (motionVariant === "none") {
    if (!open) return null;
    return (
      <motion.div className={clsx(styles.panel, styles[position], className)} style={panelStyle}>
        {content}
      </motion.div>
    );
  }

  const variant = buildMotionVariants(widthPx)[motionVariant];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={clsx(styles.panel, styles[position], className)}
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

export default DndSidePanel;
