import { WATER_FRAGMENT_SHADER, WATER_VERTEX_SHADER } from "./waterShader";
import { WATER_FRONT_COLOR } from "./constants";
import type { WaterTuning } from "./types";

const MAX_DPR = 1.5;
const MOBILE_SCALE = 0.75;
const MOBILE_BREAKPOINT = 768;
// Média de 30 frames acima de ~24ms: baixa a escala; no piso, para
const PERF_WINDOW = 30;
const PERF_BUDGET_MS = 24;
const QUALITY_STEP = 0.75;
const QUALITY_FLOOR = 0.5;
// Fade lateral: clamp(80px, 20%, 520px) de cada lado
const FADE_X_MIN = 80;
const FADE_X_RATIO = 0.2;
const FADE_X_MAX = 520;
// Abaixo desta largura o padrão encolhe junto com a tela (até o piso), para as
// células não ficarem gigantes no mobile
const SCALE_REF_WIDTH = 1280;
const SCALE_FLOOR = 0.45;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

interface WaterRendererCallbacks {
  onReady: () => void;
  onFail: () => void;
}

export interface WaterRenderer {
  setTuning: (tuning: WaterTuning) => void;
  setFrozenTime: (time: number | undefined) => void;
  setFadeX: (px: number | undefined) => void;
  destroy: () => void;
}

const hexToRgb = (hex: string): [number, number, number] => {
  const value = parseInt(hex.replace("#", ""), 16);
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
};

const compile = (gl: WebGL2RenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  if (import.meta.env.DEV) console.warn("[CtaWaterSurface]", gl.getShaderInfoLog(shader));
  gl.deleteShader(shader);
  return null;
};

const createProgram = (gl: WebGL2RenderingContext) => {
  const vertex = compile(gl, gl.VERTEX_SHADER, WATER_VERTEX_SHADER);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, WATER_FRAGMENT_SHADER);
  if (!vertex || !fragment) return null;
  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
};

// Desenha só com o canvas visível e a aba ativa; o tempo do shader acumula
// apenas enquanto anima, então pausar e voltar não dá salto
export const createWaterRenderer = (
  canvas: HTMLCanvasElement,
  initialTuning: WaterTuning,
  { onReady, onFail }: WaterRendererCallbacks,
): WaterRenderer | null => {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
  });
  const program = gl && createProgram(gl);
  if (!gl || !program) {
    onFail();
    return null;
  }

  const uniforms = {
    resolution: gl.getUniformLocation(program, "u_resolution"),
    pixelRatio: gl.getUniformLocation(program, "u_pixelRatio"),
    bleed: gl.getUniformLocation(program, "u_bleed"),
    fadeX: gl.getUniformLocation(program, "u_fadeX"),
    time: gl.getUniformLocation(program, "u_time"),
    scale: gl.getUniformLocation(program, "u_scale"),
    intensity: gl.getUniformLocation(program, "u_intensity"),
    front: gl.getUniformLocation(program, "u_front"),
    mid: gl.getUniformLocation(program, "u_mid"),
  };
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  gl.useProgram(program);
  gl.uniform3fv(uniforms.front, hexToRgb(WATER_FRONT_COLOR));

  let tuning = initialTuning;
  let frozenTime: number | undefined;
  let shaderTime = 0;
  let quality = 1;
  let isInView = false;
  let isPageVisible = !document.hidden;
  let isStopped = false;
  let isReady = false;
  let rafId = 0;
  let lastNow = 0;
  let frameTimes: number[] = [];
  let pixelRatio = 1;
  let cssWidth = 1;
  let fadeXOverride: number | undefined;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const mobile = window.innerWidth < MOBILE_BREAKPOINT ? MOBILE_SCALE : 1;
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR) * mobile * quality;
    pixelRatio = dpr;
    cssWidth = rect.width;
    const width = Math.max(1, Math.round(rect.width * dpr));
    const height = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
  };

  const draw = () => {
    if (gl.isContextLost()) return;
    resize();
    gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
    gl.uniform1f(uniforms.pixelRatio, pixelRatio);
    // A caixa de mídia sobe a sangria acima da .surface (top negativo)
    gl.uniform1f(uniforms.bleed, Math.max(0, -(canvas.parentElement?.offsetTop ?? 0)));
    gl.uniform1f(uniforms.fadeX, fadeXOverride ?? clamp(cssWidth * FADE_X_RATIO, FADE_X_MIN, FADE_X_MAX));
    gl.uniform1f(uniforms.time, frozenTime !== undefined ? frozenTime * tuning.speed : shaderTime);
    gl.uniform1f(uniforms.scale, tuning.scale * clamp(cssWidth / SCALE_REF_WIDTH, SCALE_FLOOR, 1));
    gl.uniform1f(uniforms.intensity, tuning.intensity);
    gl.uniform3fv(uniforms.mid, hexToRgb(tuning.color));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!isReady) {
      isReady = true;
      onReady();
    }
  };

  const trackPerformance = (delta: number) => {
    frameTimes.push(delta);
    if (frameTimes.length < PERF_WINDOW) return;
    const average = frameTimes.reduce((sum, value) => sum + value, 0) / frameTimes.length;
    frameTimes = [];
    if (average <= PERF_BUDGET_MS) return;
    if (quality > QUALITY_FLOOR) quality = Math.max(QUALITY_FLOOR, quality * QUALITY_STEP);
    else isStopped = true;
  };

  const loop = (now: number) => {
    const delta = now - lastNow;
    lastNow = now;
    shaderTime += (delta / 1000) * tuning.speed;
    trackPerformance(delta);
    draw();
    rafId = isStopped ? 0 : requestAnimationFrame(loop);
  };

  const update = () => {
    const shouldRun = isInView && isPageVisible && frozenTime === undefined && !isStopped;
    if (shouldRun && !rafId) {
      lastNow = performance.now();
      frameTimes = [];
      rafId = requestAnimationFrame(loop);
    } else if (!shouldRun && rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    // Parado mas visível (congelado ou sem orçamento): um frame estático
    if (!rafId && isInView) draw();
  };

  const intersection = new IntersectionObserver(([entry]) => {
    isInView = entry.isIntersecting;
    update();
  });
  intersection.observe(canvas);

  const resizeObserver = new ResizeObserver(() => !rafId && isInView && draw());
  resizeObserver.observe(canvas);

  const handleVisibility = () => {
    isPageVisible = !document.hidden;
    update();
  };
  document.addEventListener("visibilitychange", handleVisibility);

  const handleContextLost = (event: Event) => {
    event.preventDefault();
    isStopped = true;
    update();
    onFail();
  };
  canvas.addEventListener("webglcontextlost", handleContextLost);

  return {
    setTuning: (next) => {
      tuning = next;
      if (!rafId && isInView) draw();
    },
    setFrozenTime: (time) => {
      frozenTime = time;
      update();
    },
    setFadeX: (px) => {
      fadeXOverride = px;
      if (!rafId && isInView) draw();
    },
    destroy: () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      intersection.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
    },
  };
};
