import { BuilderCanvasRef, PointerCoords } from "../../types/builder-drag.types";

/**
 * Conversão de coordenada do pointer pro drag remoto (Fase 3 — indicador de
 * "outro usuário está arrastando isto agora", feature nova, não faz parte do
 * RDN original). Nunca usamos `clientX/clientY` bruto entre usuários
 * diferentes: viewport, scroll e resolução divergem. Em vez disso,
 * publicamos a posição relativa ao CONTEÚDO do canvas (inclui scrollTop) —
 * o mesmo sistema de coordenadas (px a partir do canto superior esquerdo do
 * canvas) usado pelos próprios cards. Quem consome (`RemoteDragStackOverlay`)
 * é montado DENTRO do canvas como `position: absolute`, então usa o ponto
 * publicado direto como `top`/`left`, sem reconverter pra coordenada de
 * tela — não precisa de uma função inversa aqui. Não é um cursor de
 * precisão pixel-a-pixel — é um indicador de "isto está sendo arrastado,
 * mais ou menos aqui".
 */
export function toCanvasRelativeCoords(
  canvasRef: BuilderCanvasRef | null,
  clientX: number,
  clientY: number,
): PointerCoords {
  const el = canvasRef?.current;
  if (!el) return { x: clientX, y: clientY };
  const rect = el.getBoundingClientRect();
  return { x: clientX - rect.left, y: clientY - rect.top + el.scrollTop };
}
