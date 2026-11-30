import type { ReactNode } from "react";

export type SectionTitleAlign = "start" | "center";

// Entrada do título (uma por seção, ligada ao tema dela):
// rise = sobe do desfoque + brilho no destaque; fill = o contorno do destaque
// é preenchido da esquerda para a direita; words = palavra por palavra;
// import = as letras do destaque chegam da direita com barra de progresso;
// convert = o destaque nasce no roxo do Google Forms e vira o vermelho do app;
// curtain = sobe de trás de uma máscara; flip = vira como placa de placar
export type SectionTitleReveal = "rise" | "fill" | "words" | "import" | "convert" | "curtain" | "flip";

export interface SectionTitleProps {
  reveal?: SectionTitleReveal;
  // Enfeite preso ao fim do destaque, fora do fluxo (não muda a quebra de linha)
  adornment?: ReactNode;
  // Primeira linha, em branco
  lead: string;
  // Segunda linha, na cor de destaque
  highlight: string;
  as?: "h2" | "h3";
  align?: SectionTitleAlign;
  id?: string;
  className?: string;
}
