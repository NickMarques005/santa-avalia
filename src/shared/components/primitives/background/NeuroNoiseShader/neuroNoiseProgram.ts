import { hexToRgb, type ShaderProgram } from "../ShaderCanvas";
import type { NeuroNoiseTuning } from "./types";

// Mesmo "neuro noise" (Paper Shaders) da superfície da CTA, sem as máscaras
// dela: filamentos da cor base até o realce nos cruzamentos, fundo
// transparente e alpha premultiplicado. O recorte fica com o CSS de quem usa.
// A escala é em px CSS a partir do centro, então o tamanho das células não
// depende do tamanho do elemento
const FRAGMENT = `#version 300 es
precision highp float;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_time;
uniform float u_scale;
uniform float u_intensity;
uniform vec3 u_color;
uniform vec3 u_highlight;

out vec4 fragColor;

#define ROTATION 0.9076 // 52deg
#define BRIGHTNESS 0.05
#define CONTRAST 0.15

vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}

float neuroShape(vec2 uv, float t) {
  vec2 sineAcc = vec2(0.0);
  vec2 res = vec2(0.0);
  float scale = 8.0;
  for (int j = 0; j < 15; j++) {
    uv = rotate(uv, 1.0);
    sineAcc = rotate(sineAcc, 1.0);
    vec2 layer = uv * scale + float(j) + sineAcc - t;
    sineAcc += sin(layer);
    res += (0.5 + 0.5 * cos(layer)) / scale;
    scale *= 1.2;
  }
  return res.x + res.y;
}

void main() {
  vec2 px = (gl_FragCoord.xy - 0.5 * u_resolution) / u_pixelRatio;
  vec2 uv = rotate(px, ROTATION) * 0.0013 / u_scale;

  float noise = neuroShape(uv, 0.5 * u_time);
  noise = (1.0 + BRIGHTNESS) * noise * noise;
  noise = pow(noise, 0.7 + 6.0 * CONTRAST);
  noise = min(1.4, noise);

  vec3 color = mix(u_color, u_highlight, smoothstep(0.7, 1.4, noise));
  float alpha = clamp(noise * u_intensity, 0.0, 1.0);
  fragColor = vec4(color * alpha, alpha);
}`;

export const NEURO_NOISE_PROGRAM: ShaderProgram<NeuroNoiseTuning> = {
  name: "NeuroNoiseShader",
  fragment: FRAGMENT,
  uniforms: ["u_scale", "u_intensity", "u_color", "u_highlight"],
  setUniforms(gl, locations, tuning) {
    gl.uniform1f(locations.u_scale, tuning.scale);
    gl.uniform1f(locations.u_intensity, tuning.intensity);
    gl.uniform3fv(locations.u_color, hexToRgb(tuning.color));
    gl.uniform3fv(locations.u_highlight, hexToRgb(tuning.highlight));
  },
};
