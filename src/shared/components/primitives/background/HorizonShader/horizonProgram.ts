import { hexToRgb, type ShaderProgram } from "../ShaderCanvas";
import type { HorizonTuning } from "./types";

// Horizonte líquido: uma curva que atravessa a largura toda no meio do canvas, deformada por ondas lentas + ruído
// (a forma muda no lugar, nada desliza). No centro, um filete claro de espessura variável; em volta, halo difuso;
// acima e abaixo, manchas de cor que se dissolvem. Tudo em px CSS (não depende do tamanho do elemento), fundo
// transparente e alpha premultiplicado. O tempo é contínuo, então o loop não tem salto.
const FRAGMENT = `#version 300 es
precision highp float;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_time;
uniform float u_intensity;
uniform vec3 u_core;
uniform vec3 u_glow;
uniform vec3 u_warm;
uniform vec3 u_deep;

out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 px = (gl_FragCoord.xy - 0.5 * u_resolution) / u_pixelRatio;
  float halfHeight = 0.5 * u_resolution.y / u_pixelRatio;
  float x = px.x;
  float t = u_time;

  // Ondulação orgânica: ondas lentas que se cruzam + ruído evoluindo no tempo (deforma, não translada)
  float wave = 5.0 * sin(x * 0.0042 + t * 0.55) * sin(x * 0.0011 - t * 0.23)
             + 11.0 * (fbm(vec2(x * 0.0030, t * 0.20)) - 0.47);
  float d = px.y - wave; // > 0 acima do horizonte
  float ad = abs(d);

  // Filete de espessura variável e halo que acompanha
  float width = mix(0.45, 2.6, smoothstep(0.3, 0.75, fbm(vec2(x * 0.0050 + 40.0, t * 0.30))));
  float core = exp(-(d * d) / (width * width));
  float halo = exp(-ad / (5.0 + 5.0 * width));

  // Manchas de cor acima/abaixo, irregulares ao longo da largura
  float patchAbove = smoothstep(0.32, 0.78, fbm(vec2(x * 0.0018 - t * 0.06, t * 0.05 + 3.0)));
  float patchBelow = smoothstep(0.32, 0.78, fbm(vec2(x * 0.0016 + t * 0.05 + 11.0, -t * 0.04)));
  float above = smoothstep(-6.0, 8.0, d) * exp(-max(d, 0.0) / 18.0) * patchAbove;
  float below = (1.0 - smoothstep(-8.0, 6.0, d)) * exp(-max(-d, 0.0) / 14.0) * patchBelow;

  // Cores trocando de lugar devagar
  vec3 glowColor = mix(u_glow, u_warm, smoothstep(0.3, 0.7, fbm(vec2(x * 0.0012 + t * 0.04, 7.0))));

  // Some antes das bordas do canvas (sem corte reto) e nas pontas da largura
  float fall = 1.0 - smoothstep(halfHeight * 0.5, halfHeight * 0.95, ad);
  float xn = gl_FragCoord.x / u_resolution.x;
  float edge = smoothstep(0.0, 0.06, xn) * (1.0 - smoothstep(0.94, 1.0, xn));
  float mask = fall * edge * u_intensity;

  float wCore = core * 0.95;
  float wHalo = halo * 0.45;
  float wAbove = above * 0.4;
  float wBelow = below * 0.5;
  float total = (wCore + wHalo + wAbove + wBelow) * mask;
  vec3 rgb = (u_core * wCore + glowColor * wHalo + u_warm * wAbove + u_deep * wBelow) * mask;

  float alpha = min(total, 1.0);
  if (total > 1.0) rgb *= alpha / total;
  fragColor = vec4(rgb, alpha);
}`;

export const HORIZON_PROGRAM: ShaderProgram<HorizonTuning> = {
  name: "HorizonShader",
  fragment: FRAGMENT,
  uniforms: ["u_intensity", "u_core", "u_glow", "u_warm", "u_deep"],
  setUniforms(gl, locations, tuning) {
    gl.uniform1f(locations.u_intensity, tuning.intensity);
    gl.uniform3fv(locations.u_core, hexToRgb(tuning.core));
    gl.uniform3fv(locations.u_glow, hexToRgb(tuning.glow));
    gl.uniform3fv(locations.u_warm, hexToRgb(tuning.warm));
    gl.uniform3fv(locations.u_deep, hexToRgb(tuning.deep));
  },
};
