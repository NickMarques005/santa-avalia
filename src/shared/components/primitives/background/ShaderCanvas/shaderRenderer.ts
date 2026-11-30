import type { ShaderInstanceState, ShaderProgram, ShaderTuningBase, UniformLocations } from "./types";

// Um único contexto WebGL2 para o app inteiro: cada shader de fundo é só um
// canvas 2D. A cada frame o programa da instância roda no canvas escondido no
// tamanho dela e o resultado é copiado para ela (drawImage). Assim N instâncias,
// de qualquer shader, custam 1 contexto e 1 requestAnimationFrame, sem esbarrar
// no limite de contextos do navegador

const MAX_DPR = 2;
const MAX_SIZE = 2048;
// Os efeitos são lentos: 30 fps não se nota e gasta metade
const FRAME_MS = 1000 / 30;
// Média de 30 frames com o trabalho acima do orçamento: baixa a resolução; no piso, congela
const PERF_WINDOW = 30;
const PERF_BUDGET_MS = 8;
const QUALITY_STEP = 0.75;
const QUALITY_FLOOR = 0.5;

// Triângulo que cobre o viewport inteiro, sem buffers (gl_VertexID)
const VERTEX_SHADER = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

// Todo fragment shader recebe estes três; o resto vem do programa
const COMMON_UNIFORMS = ["u_resolution", "u_pixelRatio", "u_time"] as const;

interface CompiledProgram {
  program: WebGLProgram;
  locations: UniformLocations;
}

interface Instance {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  program: ShaderProgram<ShaderTuningBase>;
  tuning: ShaderTuningBase;
  state: ShaderInstanceState;
  // Cada instância começa num ponto diferente da animação
  time: number;
  cssWidth: number;
  cssHeight: number;
  isVisible: boolean;
}

export interface ShaderHandle<T extends ShaderTuningBase> {
  setTuning: (tuning: T) => void;
  destroy: () => void;
}

const instances = new Map<Element, Instance>();
// null = o programa não compilou; quem usa fica no fundo em CSS
const compiled = new Map<ShaderProgram<ShaderTuningBase>, CompiledProgram | null>();

let gl: WebGL2RenderingContext | null = null;
let glCanvas: HTMLCanvasElement | null = null;
let activeProgram: WebGLProgram | null = null;
let hasFailed = false;
let isStatic = false;
let isStopped = false;
let isPageVisible = true;
let quality = 1;
let rafId = 0;
let staticRafId = 0;
let lastNow = 0;
let sinceFrame = 0;
let frameTimes: number[] = [];
let intersection: IntersectionObserver | null = null;
let resizeObserver: ResizeObserver | null = null;

// Aceita #rrggbb e #rrggbbaa (alpha 1 quando omitido)
export const hexToRgba = (hex: string): [number, number, number, number] => {
  const clean = hex.replace("#", "");
  const value = parseInt(clean.slice(0, 6), 16);
  const alpha = clean.length === 8 ? parseInt(clean.slice(6, 8), 16) / 255 : 1;
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255, alpha];
};

export const hexToRgb = (hex: string): [number, number, number] => {
  const [r, g, b] = hexToRgba(hex);
  return [r, g, b];
};

// Movimento reduzido ou economia de dados: um frame parado, sem loop
const prefersStatic = () => {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches || Boolean(connection?.saveData);
};

const compile = (context: WebGL2RenderingContext, type: number, source: string, name: string) => {
  const shader = context.createShader(type);
  if (!shader) return null;
  context.shaderSource(shader, source);
  context.compileShader(shader);
  if (context.getShaderParameter(shader, context.COMPILE_STATUS)) return shader;
  if (import.meta.env.DEV) console.warn(`[${name}]`, context.getShaderInfoLog(shader));
  context.deleteShader(shader);
  return null;
};

const getCompiled = (definition: ShaderProgram<ShaderTuningBase>) => {
  if (compiled.has(definition)) return compiled.get(definition) ?? null;
  if (!gl) return null;

  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER, definition.name);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, definition.fragment, definition.name);
  let result: CompiledProgram | null = null;
  if (vertex && fragment) {
    const program = gl.createProgram();
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const locations: UniformLocations = {};
      for (const uniform of [...COMMON_UNIFORMS, ...definition.uniforms]) {
        locations[uniform] = gl.getUniformLocation(program, uniform);
      }
      result = { program, locations };
    }
  }
  if (vertex) gl.deleteShader(vertex);
  if (fragment) gl.deleteShader(fragment);
  compiled.set(definition, result);
  return result;
};

const hasVisibleInstance = () => {
  for (const instance of instances.values()) if (instance.isVisible) return true;
  return false;
};

const renderInstance = (context: WebGL2RenderingContext, target: HTMLCanvasElement, instance: Instance) => {
  const { cssWidth, cssHeight, tuning } = instance;
  const entry = compiled.get(instance.program);
  if (!cssWidth || !cssHeight || !entry) return;

  const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR) * quality;
  const ratio = Math.min(dpr, MAX_SIZE / cssWidth, MAX_SIZE / cssHeight);
  const width = Math.max(1, Math.round(cssWidth * ratio));
  const height = Math.max(1, Math.round(cssHeight * ratio));

  // O canvas do shader só cresce; cada instância usa o canto de baixo (origem do GL)
  if (target.width < width) target.width = width;
  if (target.height < height) target.height = height;

  if (activeProgram !== entry.program) {
    context.useProgram(entry.program);
    activeProgram = entry.program;
  }
  const { locations } = entry;
  context.viewport(0, 0, width, height);
  context.uniform2f(locations.u_resolution, width, height);
  context.uniform1f(locations.u_pixelRatio, ratio);
  context.uniform1f(locations.u_time, instance.time);
  instance.program.setUniforms(context, locations, tuning, instance.state);
  context.drawArrays(context.TRIANGLES, 0, 3);

  const { canvas, ctx } = instance;
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  // Redimensionar zera o estado do 2D; "copy" substitui sem precisar limpar
  ctx.globalCompositeOperation = "copy";
  ctx.drawImage(target, 0, target.height - height, width, height, 0, 0, width, height);
  if (!canvas.dataset.ready) canvas.dataset.ready = "true";
};

const renderVisible = () => {
  if (!gl || !glCanvas || gl.isContextLost()) return 0;
  const start = performance.now();
  for (const instance of instances.values()) {
    if (instance.isVisible) renderInstance(gl, glCanvas, instance);
  }
  return performance.now() - start;
};

const trackPerformance = (workMs: number) => {
  frameTimes.push(workMs);
  if (frameTimes.length < PERF_WINDOW) return;
  const average = frameTimes.reduce((sum, value) => sum + value, 0) / frameTimes.length;
  frameTimes = [];
  if (average <= PERF_BUDGET_MS) return;
  if (quality > QUALITY_FLOOR) quality = Math.max(QUALITY_FLOOR, quality * QUALITY_STEP);
  else isStopped = true;
};

const shouldAnimate = () => !isStatic && !isStopped && !hasFailed && isPageVisible && hasVisibleInstance();

const loop = (now: number) => {
  // Teto no delta: voltar de uma pausa longa não dá salto
  const delta = Math.min(now - lastNow, 100);
  lastNow = now;
  for (const instance of instances.values()) {
    if (instance.isVisible) instance.time += (delta / 1000) * instance.tuning.speed;
  }
  sinceFrame += delta;
  if (sinceFrame >= FRAME_MS - 1) {
    sinceFrame = 0;
    trackPerformance(renderVisible());
  }
  rafId = shouldAnimate() ? requestAnimationFrame(loop) : 0;
};

// Parado mas visível (estático, congelado ou recém-ajustado): um frame avulso
const requestStaticFrame = () => {
  if (rafId || staticRafId || hasFailed) return;
  staticRafId = requestAnimationFrame(() => {
    staticRafId = 0;
    renderVisible();
  });
};

const update = () => {
  if (shouldAnimate()) {
    if (!rafId) {
      lastNow = performance.now();
      sinceFrame = FRAME_MS;
      frameTimes = [];
      rafId = requestAnimationFrame(loop);
    }
    return;
  }
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
  requestStaticFrame();
};

const fail = () => {
  hasFailed = true;
  cancelAnimationFrame(rafId);
  cancelAnimationFrame(staticRafId);
  rafId = 0;
  staticRafId = 0;
};

const init = () => {
  if (gl || hasFailed) return !hasFailed;

  glCanvas = document.createElement("canvas");
  const context = glCanvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
  });
  if (!context) {
    hasFailed = true;
    return false;
  }

  gl = context;
  gl.bindVertexArray(gl.createVertexArray());

  // Sem o contexto, cada canvas fica com o último frame sobre o fundo em CSS de quem usa
  glCanvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    fail();
  });

  isStatic = prefersStatic();
  isPageVisible = !document.hidden;
  document.addEventListener("visibilitychange", () => {
    isPageVisible = !document.hidden;
    update();
  });

  intersection = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const instance = instances.get(entry.target);
      if (instance) instance.isVisible = entry.isIntersecting;
    }
    update();
  });

  resizeObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const instance = instances.get(entry.target);
      if (!instance) continue;
      instance.cssWidth = entry.contentRect.width;
      instance.cssHeight = entry.contentRect.height;
    }
    if (!rafId) requestStaticFrame();
  });

  return true;
};

export const registerShader = <T extends ShaderTuningBase>(
  canvas: HTMLCanvasElement,
  program: ShaderProgram<T>,
  tuning: T,
): ShaderHandle<T> | null => {
  if (!init() || !getCompiled(program)) return null;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const instance: Instance = {
    canvas,
    ctx,
    program,
    tuning,
    state: {},
    time: Math.random() * 100,
    cssWidth: 0,
    cssHeight: 0,
    isVisible: false,
  };
  instances.set(canvas, instance);
  intersection?.observe(canvas);
  resizeObserver?.observe(canvas);

  return {
    setTuning: (next) => {
      instance.tuning = next;
      if (!rafId) requestStaticFrame();
    },
    destroy: () => {
      if (gl && !gl.isContextLost()) program.dispose?.(gl, instance.state);
      instances.delete(canvas);
      intersection?.unobserve(canvas);
      resizeObserver?.unobserve(canvas);
      update();
    },
  };
};
