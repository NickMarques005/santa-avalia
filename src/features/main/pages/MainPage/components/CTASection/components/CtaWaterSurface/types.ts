export interface WaterTuning {
  // Multiplica o tempo do shader
  speed: number;
  // Densidade do padrão (maior = células menores)
  scale: number;
  // Multiplica o alpha final
  intensity: number;
  // Cor dos filamentos (hex)
  color: string;
}

export interface WaterCanvasProps {
  onReady: () => void;
  onFail: () => void;
}
