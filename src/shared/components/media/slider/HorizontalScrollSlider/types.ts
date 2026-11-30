export interface HorizontalScrollSliderProps {
  children: React.ReactNode;
  // Distância de cada clique nas setas: px fixos (padrão 150) ou "page" = 80% da largura visível — para cards grandes.
  scrollAmount?: number | "page";
}