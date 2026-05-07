import { ReactNode } from "react";

export type HeroSliderColorVariant = "dark" | "red" | "blue";

export type SlidePosition = "active" | "prev" | "next" | "hidden";

/** Contexto passado para cada card via renderSlide */
export interface HeroSliderRenderContext {
  /** Índice absoluto deste card no array */
  index: number;
  /** Posição relativa ao slide ativo */
  position: SlidePosition;
  /** Indica se uma transição está em progresso */
  isAnimating: boolean;
}

export interface HeroSliderProps {
  /** Total de slides */
  total: number;
  /** Renderiza o conteúdo de cada card — chamado para todos os cards visíveis */
  renderSlide: (ctx: HeroSliderRenderContext) => ReactNode;
  /**
   * URL da imagem decorativa (mascote) exibida na borda inferior esquerda.
   * Quando presente, o slide ativo é deslocado para a direita para abrir espaço.
   */
  mascotImageUrl?: string;
  /** Variante de cor do slider — afeta background, controles e bordas dos cards */
  colorVariant?: HeroSliderColorVariant;
  /**
   * Retorna a URL da imagem de fundo desfocado por índice do slide ativo.
   */
  getBackgroundUrl?: (index: number) => string | null | undefined;
  /** Intervalo do autoplay em ms (padrão: 7000) */
  autoPlayInterval?: number;
  className?: string;
}
