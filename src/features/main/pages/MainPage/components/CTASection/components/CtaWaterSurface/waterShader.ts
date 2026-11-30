// Triângulo que cobre a tela inteira, sem buffers (gl_VertexID)
export const WATER_VERTEX_SHADER = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

// Luz da superfície do mar: filamentos de "neuro noise" (Paper Shaders) que
// vão da cor média à clara nos cruzamentos. Fundo transparente, saída em alpha
// premultiplicado. O canvas sangra u_bleed px acima da caixa da superfície:
// o padrão é ancorado no centro da caixa (crescer a sangria não o desloca) e
// os fades de topo, base e laterais saem daqui, sem corte em nenhuma borda
export const WATER_FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_bleed;
uniform float u_fadeX;
uniform float u_time;
uniform float u_scale;
uniform float u_intensity;
uniform vec3 u_front;
uniform vec3 u_mid;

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

float smootherstep01(float t) {
  t = clamp(t, 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

// Alpha vertical, y em px CSS a partir do topo do canvas. Na sangria sobe de 0
// até 1 na borda antiga; abaixo dela segue a rampa de antes (1 -> 0.55 na
// metade da caixa -> 0 na base)
float verticalAlpha(float y, float height) {
  if (y < u_bleed) return pow(smootherstep01(y / max(u_bleed, 1.0)), 1.6);
  float s = (y - u_bleed) / max(height - u_bleed, 1.0);
  return s < 0.55 ? mix(1.0, 0.55, s / 0.55) : mix(0.55, 0.0, (s - 0.55) / 0.45);
}

void main() {
  vec2 size = u_resolution / u_pixelRatio;
  vec2 css = gl_FragCoord.xy / u_pixelRatio;

  // Em px CSS a partir do centro da caixa (sem a sangria): o tamanho das
  // células não depende do canvas
  vec2 px = css - vec2(0.5 * size.x, 0.5 * (size.y - u_bleed));
  vec2 uv = rotate(px, ROTATION) * 0.0013 / u_scale;

  float edge = smootherstep01(css.x / u_fadeX) * smootherstep01((size.x - css.x) / u_fadeX);
  float mask = edge * verticalAlpha(size.y - css.y, size.y);

  float noise = neuroShape(uv, 0.5 * u_time);
  noise = (1.0 + BRIGHTNESS) * noise * noise;
  noise = pow(noise, 0.7 + 6.0 * CONTRAST);
  noise = min(1.4, noise);

  vec3 color = mix(u_mid, u_front, smoothstep(0.7, 1.4, noise));
  float alpha = clamp(noise * u_intensity, 0.0, 1.0) * mask;
  fragColor = vec4(color * alpha, alpha);
}`;
