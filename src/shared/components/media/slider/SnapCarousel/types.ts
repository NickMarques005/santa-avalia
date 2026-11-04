export interface SnapCarouselProps {
  // nome acessivel da regiao (aria-label)
  label: string;
  // titulo exibido no cabecalho, ao lado dos controles
  title: React.ReactNode;
  // quantos itens cabem por vez (1 = um por vez em largura total)
  perView: number;
  // "atual/total" no cabecalho
  showCounter?: boolean;
  // pontos de navegacao (so aparecem com overflow e poucos itens)
  showDots?: boolean;
  children: React.ReactNode;
}
