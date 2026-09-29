import type React from "react";
import { IconType } from "react-icons";
import type { MotionValue } from "framer-motion";

export type DndSidePanelPosition = "sticky" | "fixed";

// "slide" (padrão): wipe via clip-path a partir da borda direita — dá o
// efeito de slide-in sem nunca desenhar fora da própria caixa (diferente
// de um transform: translateX, que "vaza" visualmente pra fora do próprio
// item de flex e é contado como overflow horizontal do documento). "fade":
// só opacidade, pra quando o wipe não fizer sentido no contexto. "none":
// aparece/some sem transição.
export type DndSidePanelMotionVariant = "slide" | "fade" | "none";

export interface DndSidePanelProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  icon?: IconType;
  // Largura fixa da coluna — default cobre o caso comum de uma lista de
  // itens arrastáveis.
  width?: string;
  className?: string;
  children?: React.ReactNode;
  // "sticky" (padrão): acompanha o scroll do documento mas gruda em
  // `topOffset` enquanto o irmão flex ao lado (ex: a lista de sessões) for
  // mais alto que a viewport — o próprio painel nunca estica além de
  // `100vh - topOffset - bottomOffset`, com scroll interno a partir daí.
  // "fixed": sai do fluxo normal e fica preso à viewport, como o
  // ScreenSidePanel — útil quando o painel não é mais um irmão flex do
  // conteúdo ao lado.
  position?: DndSidePanelPosition;
  // Tipicamente a altura animada do header da página (ex: o `paddingSpring`
  // de CurrentEventEditStructure, repassado via useScreenSidePanel) — um
  // número estático aqui faz o painel "sticky" grudar num ponto mais alto
  // que o header (que fica por cima, `position: fixed`), escondendo o topo
  // do painel atrás dele.
  topOffset?: number | MotionValue<number>;
  bottomOffset?: number;
  // Só usado em position="fixed" (em "sticky" a largura já resolve a borda
  // direita via o próprio fluxo flex).
  rightOffset?: number;
  motionVariant?: DndSidePanelMotionVariant;
}
