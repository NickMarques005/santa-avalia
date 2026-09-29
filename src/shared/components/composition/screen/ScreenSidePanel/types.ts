import { HTMLMotionProps, MotionValue } from "framer-motion";

// "push": parte da hierarquia — a página reserva espaço (padding-right) pra
// ele. "overlay": flutua sobre o conteúdo, com backdrop. "default": resolve
// pra "push"/"overlay" em runtime, conforme breakpoint (ver useBreakpointDown
// + prop `overlayBelow` em RetractableSidebar).
export type ScreenSidePanelMode = "push" | "overlay" | "default";

// Estende HTMLMotionProps<"div"> (menos `style`, que a gente monta por
// dentro) — deixa o caller (RetractableSidebar) dirigir a animação de
// entrada/saída (initial/animate/exit/transition) e atributos de
// acessibilidade (role/aria-*) através dessa primitiva.
export interface ScreenSidePanelProps extends Omit<HTMLMotionProps<"div">, "style"> {
  // inset do topo (altura do header, tipicamente uma MotionValue animada já
  // calculada pela página — ex: o `paddingSpring` de CurrentEventEditStructure)
  topOffset?: number | MotionValue<number>;
  width: string;
  // desloca a borda direita pela largura da scrollbar nativa
  // (--default-scrollbar-width, ver useScrollbarWidth) pra não desenhar por
  // cima dela — esse painel é `position: fixed; right: 0`, fora da
  // hierarquia normal do documento, então não é "espremido" pela scrollbar
  // como conteúdo em fluxo normal seria. Ligado por padrão; no-op seguro
  // quando a var não foi setada (cai no fallback 0px).
  compensateScrollbar?: boolean;
}

export interface ScreenSidePanelContextValue {
  // largura (px) atualmente reservada por um painel em modo "push" — 0 quando
  // nenhum está ativo. Spring já aplicado, pronto pra virar padding-right.
  widthSpring: MotionValue<number>;
  setActiveWidth: (px: number) => void;
  topOffset?: number | MotionValue<number>;
}

export interface ScreenSidePanelProviderProps {
  topOffset?: number | MotionValue<number>;
  children: React.ReactNode;
}
