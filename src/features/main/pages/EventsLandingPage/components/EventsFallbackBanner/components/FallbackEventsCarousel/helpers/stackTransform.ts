export interface StackTransform {
  y: number;
  z: number;
  scale: number;
  rotateX: number;
  opacity: number;
  zIndex: number;
}

/**
 * Posição de um card pela distância até o ativo: o ativo à frente, os vizinhos (±1) menores,
 * esmaecidos e inclinados para trás; daí em diante some atrás deles.
 * `flat` (telas menores): sem inclinação/profundidade, só deslocamento e escala.
 */
export function getStackTransform(offset: number, flat: boolean): StackTransform {
  const distance = Math.min(Math.abs(offset), 2);
  const dir = Math.sign(offset);

  if (distance === 0) return { y: 0, z: 0, scale: 1, rotateX: 0, opacity: 1, zIndex: 3 };

  if (flat) {
    return distance === 1
      ? { y: dir * 80, z: 0, scale: 0.9, rotateX: 0, opacity: 0.5, zIndex: 2 }
      : { y: dir * 124, z: 0, scale: 0.8, rotateX: 0, opacity: 0, zIndex: 1 };
  }

  return distance === 1
    ? { y: dir * 98, z: -60, scale: 0.86, rotateX: -dir * 14, opacity: 0.55, zIndex: 2 }
    : { y: dir * 160, z: -140, scale: 0.72, rotateX: -dir * 22, opacity: 0, zIndex: 1 };
}
