// Quantas linhas até a variação de fase se repetir (altura do ladrilho)
const LINES_PER_TILE = 12;
// Variação máxima de fase entre linhas (rad): o efeito de tecido
const PHASE_DRIFT = 0.7;
const SEGMENT = 8;

// Ladrilho de ondas horizontais: a fase de cada linha oscila com período de
// LINES_PER_TILE linhas, então o ladrilho emenda em cima/embaixo e, como o
// comprimento é um período inteiro, também nas laterais. Linhas extras acima e
// abaixo cobrem o trecho em que a amplitude passa da borda do ladrilho
export const buildWavePath = (spacing: number, amplitude: number, wavelength: number) => {
  const extra = Math.ceil(amplitude / spacing) + 1;
  const segments = Math.max(8, Math.round(wavelength / SEGMENT));
  const step = wavelength / segments;
  let d = "";

  for (let line = -extra; line < LINES_PER_TILE + extra; line++) {
    const phase = PHASE_DRIFT * Math.sin((2 * Math.PI * line) / LINES_PER_TILE);
    // Um segmento além de cada lateral para o traço não afinar na emenda
    for (let index = -1; index <= segments + 1; index++) {
      const x = index * step;
      const y = line * spacing + amplitude * Math.sin((2 * Math.PI * x) / wavelength + phase);
      d += `${index === -1 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(2)}`;
    }
  }

  return { d, tileHeight: LINES_PER_TILE * spacing };
};
