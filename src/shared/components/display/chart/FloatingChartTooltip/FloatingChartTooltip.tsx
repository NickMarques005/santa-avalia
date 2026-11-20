import { isValidElement, cloneElement, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";
import { DefaultTooltipContent, type TooltipProps } from "recharts";
import type { NameType, ValueType } from "recharts/types/component/DefaultTooltipContent";
import styles from "./FloatingChartTooltip.module.scss";

type RechartsTooltipProps = TooltipProps<ValueType, NameType>;

interface FloatingChartTooltipProps extends Partial<RechartsTooltipProps> {
  /** O mesmo `content` que iria no `<Tooltip>` do Recharts. Sem ele, usa o conteúdo padrão (formatter/contentStyle valem). */
  content?: RechartsTooltipProps["content"];
}

interface Pinned {
  node: ReactNode;
  point: unknown;
  x: number;
  y: number;
}

const OFFSET = 14;
const EDGE = 8;

// Última posição do ponteiro na tela. Um listener só para todos os gráficos: quando o Recharts ativa o
// tooltip o evento já passou, então a posição precisa estar guardada antes.
const pointer = { x: 0, y: 0 };
let trackingPointer = false;
const trackPointer = () => {
  if (trackingPointer) return;
  trackingPointer = true;
  const update = (event: PointerEvent) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  };
  window.addEventListener("pointermove", update, { capture: true, passive: true });
  window.addEventListener("pointerdown", update, { capture: true, passive: true });
};

/** Ao lado do ponteiro (direita), vira para a esquerda/ajusta na vertical quando bateria na borda da tela. */
const place = (el: HTMLElement, x: number, y: number) => {
  const { width, height } = el.getBoundingClientRect();
  const maxLeft = window.innerWidth - width - EDGE;
  const maxTop = window.innerHeight - height - EDGE;

  let left = x + OFFSET;
  if (left > maxLeft) left = x - OFFSET - width;
  left = Math.max(EDGE, Math.min(left, maxLeft));
  const top = Math.max(EDGE, Math.min(y - height / 2, maxTop));

  el.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;
};

const renderContent = (content: FloatingChartTooltipProps["content"], props: RechartsTooltipProps) => {
  if (isValidElement(content)) return cloneElement(content, props);
  if (typeof content === "function") return content(props);
  return <DefaultTooltipContent {...props} />;
};

/**
 * Tooltip de gráfico que flutua junto ao ponteiro, fora da caixa do gráfico (portal no body), então não cobre
 * gráficos pequenos nem é cortado por `overflow`. Clicar num ponto fixa o tooltip; clicar de novo no mesmo ponto,
 * fora dele, Esc ou rolar a página solta.
 *
 * Uso: `<Tooltip content={<FloatingChartTooltip content={<MeuConteudo />} />} />` (o `<Tooltip>` precisa ser filho
 * direto do gráfico do Recharts, por isso o wrapper vai no `content`).
 */
export default function FloatingChartTooltip({ content, ...props }: FloatingChartTooltipProps) {
  const [pinned, setPinned] = useState<Pinned | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  const point = props.payload?.[0]?.payload ?? props.label;
  const live = props.active && props.payload?.length ? renderContent(content, props as RechartsTooltipProps) : null;
  const liveRef = useRef({ node: live, point });
  liveRef.current = { node: live, point };

  const hasLive = Boolean(live);
  const isPinned = Boolean(pinned);
  const visible = hasLive || isPinned;

  useEffect(trackPointer, []);

  useLayoutEffect(() => {
    if (boxRef.current) place(boxRef.current, pinned?.x ?? pointer.x, pinned?.y ?? pointer.y);
  });

  // Segue o ponteiro enquanto não está fixado (na pizza o Recharts não re-renderiza ao mover dentro da fatia).
  useEffect(() => {
    if (!hasLive || isPinned) return;
    const follow = (event: PointerEvent) => boxRef.current && place(boxRef.current, event.clientX, event.clientY);
    window.addEventListener("pointermove", follow, { passive: true });
    return () => window.removeEventListener("pointermove", follow);
  }, [hasLive, isPinned]);

  useEffect(() => {
    if (!visible) return;
    const onClick = (event: MouseEvent) => {
      if (boxRef.current?.contains(event.target as Node)) return;
      const current = liveRef.current;
      setPinned((prev) =>
        current.node && current.point !== prev?.point
          ? { node: current.node, point: current.point, x: event.clientX, y: event.clientY }
          : null,
      );
    };
    const unpin = () => setPinned(null);
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && unpin();
    window.addEventListener("click", onClick);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", unpin, { capture: true, passive: true });
    window.addEventListener("resize", unpin);
    return () => {
      window.removeEventListener("click", onClick);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", unpin, { capture: true });
      window.removeEventListener("resize", unpin);
    };
  }, [visible]);

  const node = pinned?.node ?? live;
  if (!node) return null;

  return createPortal(
    <div ref={boxRef} role="tooltip" className={clsx(styles.floating, pinned && styles.pinned)}>
      {node}
    </div>,
    document.body,
  );
}
