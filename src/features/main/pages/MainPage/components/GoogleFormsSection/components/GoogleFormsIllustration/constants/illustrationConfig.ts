import { IllustrationConfig } from "../types";

// Valores medidos na composição aprovada ("final"), com a ilustração ocupando
// ~765×570 dela; tudo em % do container para escalar junto. A mesma cena vale em
// qualquer largura: no mobile ela só encolhe
export const ILLUSTRATION_CONFIG: IllustrationConfig = {
  perspective: 1400,
  arcLift: 80,
  layout: {
    aspect: 765 / 570,
    fontScale: 1.6,
    googlePanel: { x: 18, y: 57, w: 31, rotateX: 8, rotateY: 24, rotateZ: 2 },
    santaPanel: { x: 82.5, y: 57, w: 35, rotateX: -6, rotateY: -18, rotateZ: 3 },
    badgeSize: 7.5,
    jumper: { w: 18, rotateZ: -4 },
    weightBadge: { x: 63, y: 80, w: 10, rotateX: 0, rotateY: -14, rotateZ: -4 },
    // Pontas esmaecidas (18% de cada lado) ficam atrás dos dois cards; o miolo
    // (cruzamento das fibras) cai no vão entre eles
    fibers: { left: 1, top: 32, width: 84, height: 46 },
  },
};
