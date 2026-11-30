export interface WavyLinesProps {
  // Área, posição e máscara vêm da classe de quem usa
  className?: string;
  // Cor das linhas (padrão: a `color` herdada, que também pode ser animada)
  color?: string;
  // Opacidade do traço
  opacity?: number;
  // Distância entre linhas, altura e comprimento da onda (px)
  spacing?: number;
  amplitude?: number;
  wavelength?: number;
  // Inclinação em graus (negativo sobe da esquerda para a direita)
  angle?: number;
}
