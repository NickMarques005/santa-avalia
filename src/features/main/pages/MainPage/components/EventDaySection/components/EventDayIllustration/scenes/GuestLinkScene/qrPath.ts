// QR decorativo (não é lido por câmera): 3 localizadores, 1 de alinhamento e
// módulos pseudoaleatórios fixos, montados uma vez num único path
export const QR_SIZE = 25;

const FINDERS = [
  [0, 0],
  [QR_SIZE - 7, 0],
  [0, QR_SIZE - 7],
];
const ALIGNMENT = [QR_SIZE - 9, QR_SIZE - 9];

// Anéis concêntricos: borda escura, anel claro, miolo escuro
const ringDark = (x: number, y: number, [left, top]: number[], size: number) => {
  const distance = Math.max(Math.abs(x - left - (size - 1) / 2), Math.abs(y - top - (size - 1) / 2));
  return distance !== (size - 1) / 2 - 1;
};

const inArea = (x: number, y: number, [left, top]: number[], size: number) =>
  x >= left && x < left + size && y >= top && y < top + size;

// Gerador de Park–Miller com semente fixa: o desenho é sempre o mesmo
let seed = 20261214;
const random = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

const isDark = (x: number, y: number) => {
  const finder = FINDERS.find((origin) => inArea(x, y, origin, 7));
  if (finder) return ringDark(x, y, finder, 7);
  // Faixa clara em volta dos localizadores
  if (FINDERS.some(([left, top]) => inArea(x, y, [left - 1, top - 1], 9))) return false;
  if (inArea(x, y, ALIGNMENT, 5)) return ringDark(x, y, ALIGNMENT, 5);
  return random() < 0.5;
};

let path = "";
for (let y = 0; y < QR_SIZE; y++) {
  for (let x = 0; x < QR_SIZE; x++) {
    if (isDark(x, y)) path += `M${x} ${y}h1v1h-1z`;
  }
}

export const QR_PATH = path;
