// Elemento posicionado pelo centro, em % do container, com inclinação em graus
export interface PlacedItem {
  x: number;
  y: number;
  // Largura em % da largura do container
  w: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
}

// Faixa de fibras: caixa em % do container
export interface FibersBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface IllustrationLayout {
  // Proporção largura / altura do container
  aspect: number;
  // Tamanho base do texto em % da largura do container (cqi)
  fontScale: number;
  googlePanel: PlacedItem;
  santaPanel: PlacedItem;
  // Badges circulares acima de cada card: diâmetro em % da largura do container
  badgeSize: number;
  // Cards que viajam das questões do Google Forms para as do Santa Avalia
  jumper: { w: number; rotateZ: number };
  weightBadge: PlacedItem;
  fibers: FibersBox;
}

export interface IllustrationConfig {
  // Distância da câmera em px para a perspectiva dos painéis
  perspective: number;
  // Altura do arco do badge no export, em px acima do ponto mais alto, na largura
  // de referência (765px); encolhe junto com a cena
  arcLift: number;
  layout: IllustrationLayout;
}

export interface GoogleFormsIllustrationProps {
  // Só o playground de desenvolvimento troca a config
  config?: IllustrationConfig;
  // Desliga o loop e mostra um momento fixo (playground)
  paused?: boolean;
}
