import type { CSSProperties } from "react";

export type UniformLocations = Record<string, WebGLUniformLocation | null>;

export interface ShaderTuningBase {
  // Multiplica o tempo da animação
  speed: number;
}

// Recursos de GL de uma instância (ex.: a textura da mídia), guardados entre frames
export type ShaderInstanceState = Record<string, unknown>;

// Um fragment shader do renderer compartilhado. Ele já recebe u_resolution
// (px do canvas), u_pixelRatio e u_time; o resto é declarado em `uniforms` e
// preenchido em setUniforms a cada frame
export interface ShaderProgram<T extends ShaderTuningBase> {
  // Aparece nos avisos de compilação
  name: string;
  fragment: string;
  uniforms: readonly string[];
  setUniforms(gl: WebGL2RenderingContext, locations: UniformLocations, tuning: T, state: ShaderInstanceState): void;
  // Libera o que setUniforms criou no state quando a instância sai
  dispose?(gl: WebGL2RenderingContext, state: ShaderInstanceState): void;
}

export interface ShaderCanvasProps<T extends ShaderTuningBase> {
  program: ShaderProgram<T>;
  tuning: T;
  className?: string;
  style?: CSSProperties;
}

// Props comuns dos shaders prontos (NeuroNoiseShader, WaterShader).
// Por padrão cobrem o pai inteiro (absolute, inset 0, z-index 0); o pai
// precisa de position e overflow: hidden para recortar nos cantos
export interface ShaderLayerProps {
  className?: string;
  style?: CSSProperties;
}
