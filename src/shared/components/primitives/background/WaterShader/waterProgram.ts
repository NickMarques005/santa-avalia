import { hexToRgba, type ShaderProgram } from "../ShaderCanvas";
import type { WaterMedia, WaterTuning } from "./types";

// "water" do Paper Shaders: ondas (simplex) entortam duas camadas de caustic;
// o caustic distorce a mídia (lentes) e vira brilho por cima. Alpha
// premultiplicado. O padrão acompanha a mídia (relativo à altura dela)
const FRAGMENT = `#version 300 es
precision highp float;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_time;
uniform sampler2D u_media;
uniform float u_hasMedia;
uniform float u_mediaAspect;
uniform float u_contain;
uniform vec4 u_colorBack;
uniform vec4 u_colorHighlight;
uniform float u_highlights;
uniform float u_layering;
uniform float u_edges;
uniform float u_waves;
uniform float u_caustic;
uniform float u_size;
uniform float u_scale;

out vec4 fragColor;

vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

mat2 rotate2D(float r) {
  return mat2(cos(r), sin(r), -sin(r), cos(r));
}

float causticNoise(vec2 uv, float t, float scale) {
  vec2 n = vec2(0.1);
  vec2 N = vec2(0.1);
  mat2 m = rotate2D(0.5);
  for (int j = 0; j < 6; j++) {
    uv *= m;
    n *= m;
    vec2 q = uv * scale + float(j) + n + (0.5 + 0.5 * float(j)) * (mod(float(j), 2.0) - 1.0) * t;
    n += sin(q);
    N += cos(q) / scale;
    scale *= 1.1;
  }
  return N.x + N.y + 1.0;
}

// 1 dentro da mídia, 0 fora, com borda de ~1px
float uvFrame(vec2 uv) {
  vec2 aa = fwidth(uv);
  vec2 inside = smoothstep(-aa, aa, uv) * (1.0 - smoothstep(1.0 - aa, 1.0 + aa, uv));
  return inside.x * inside.y;
}

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution;
  float canvasAspect = u_resolution.x / u_resolution.y;
  float mediaAspect = u_hasMedia > 0.5 ? u_mediaAspect : canvasAspect;

  // Tamanho da mídia em unidades do canvas (object-fit cover/contain) e o zoom
  bool wider = canvasAspect > mediaAspect;
  vec2 mediaSize = wider ? vec2(1.0, canvasAspect / mediaAspect) : vec2(mediaAspect / canvasAspect, 1.0);
  if (u_contain > 0.5) mediaSize = wider ? vec2(mediaAspect / canvasAspect, 1.0) : vec2(1.0, canvasAspect / mediaAspect);
  vec2 mediaUV = (st - 0.5) / (mediaSize * u_scale) + 0.5;
  // Textura com a linha 0 no topo
  mediaUV.y = 1.0 - mediaUV.y;

  vec2 patternUV = (mediaUV - 0.5) * vec2(mediaAspect, 1.0) / (0.01 + 0.09 * u_size);
  float t = u_time;

  float waves = snoise((0.3 + 0.1 * sin(t)) * 0.1 * patternUV + vec2(0.0, 0.4 * t));
  vec2 waveShift = u_waves * vec2(1.0, -1.0) * waves;

  float caustic = causticNoise(patternUV + waveShift, 2.0 * t, 1.5);
  caustic += u_layering * causticNoise(patternUV + 2.0 * waveShift, 1.5 * t, 2.0);
  caustic *= caustic;

  // Perto das bordas da mídia a distorção some, a menos que edges peça
  float edgeMask = smoothstep(0.0, 0.1, mediaUV.x) * smoothstep(0.0, 0.1, mediaUV.y)
    * (1.0 - smoothstep(0.9, 1.0, mediaUV.x)) * (1.0 - smoothstep(0.9, 1.0, mediaUV.y));
  edgeMask = mix(edgeMask, 1.0, u_edges);

  vec2 sampleUV = mediaUV;
  sampleUV += 0.1 * u_waves * waves * vec2(1.0, -1.0);
  sampleUV += 0.02 * u_caustic * caustic * edgeMask;

  // Em cover o canvas fica sempre coberto (a textura estica a borda);
  // em contain a mídia tem moldura e o fundo aparece em volta
  float frame = u_contain > 0.5 ? uvFrame(sampleUV) : 1.0;
  vec4 media = texture(u_media, sampleUV) * frame * u_hasMedia;

  vec3 color = u_colorBack.rgb * u_colorBack.a * (1.0 - media.a) + media.rgb;
  float alpha = u_colorBack.a + media.a * (1.0 - u_colorBack.a);

  // Realce na cor escolhida + brilho que pulsa com as ondas
  float tint = clamp(0.05 * u_highlights * caustic * u_colorHighlight.a, 0.0, 1.0);
  color = mix(color, u_colorHighlight.rgb, tint);
  alpha = mix(alpha, 1.0, tint);

  float glow = 0.025 * u_highlights * caustic * u_colorHighlight.a;
  color += glow * (0.5 + 0.5 * waves) * u_colorHighlight.rgb;
  alpha += glow * (1.5 + 0.5 * waves);

  alpha = clamp(alpha, 0.0, 1.0);
  fragColor = vec4(min(color, vec3(alpha)), alpha);
}`;

const getMediaSize = (media: WaterMedia): [number, number] =>
  media instanceof HTMLVideoElement ? [media.videoWidth, media.videoHeight] : [media.naturalWidth, media.naturalHeight];

const isMediaReady = (media: WaterMedia) =>
  media instanceof HTMLVideoElement ? media.readyState >= media.HAVE_CURRENT_DATA : media.complete;

// Sobe o frame atual da mídia para a textura da instância. Vídeo só sobe
// quando o frame muda; imagem, uma vez. Mídia de outra origem sem CORS
// bloqueia a leitura: fica sem mídia (só o brilho)
const bindMedia = (gl: WebGL2RenderingContext, media: WaterMedia, state: Record<string, unknown>) => {
  const [width, height] = getMediaSize(media);
  if (state.failedMedia === media || !width || !height || !isMediaReady(media)) return 0;

  let texture = state.texture as WebGLTexture | undefined;
  gl.activeTexture(gl.TEXTURE0);
  if (!texture) {
    texture = gl.createTexture();
    state.texture = texture;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  } else {
    gl.bindTexture(gl.TEXTURE_2D, texture);
  }

  const stamp = media instanceof HTMLVideoElement ? media.currentTime : media.currentSrc;
  if (state.media !== media || state.stamp !== stamp) {
    try {
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, media);
    } catch (error) {
      if (import.meta.env.DEV) console.warn("[WaterShader]", error);
      state.failedMedia = media;
      return 0;
    }
    state.media = media;
    state.stamp = stamp;
  }
  return width / height;
};

export const WATER_PROGRAM: ShaderProgram<WaterTuning> = {
  name: "WaterShader",
  fragment: FRAGMENT,
  uniforms: [
    "u_media",
    "u_hasMedia",
    "u_mediaAspect",
    "u_contain",
    "u_colorBack",
    "u_colorHighlight",
    "u_highlights",
    "u_layering",
    "u_edges",
    "u_waves",
    "u_caustic",
    "u_size",
    "u_scale",
  ],
  setUniforms(gl, locations, tuning, state) {
    const aspect = tuning.media ? bindMedia(gl, tuning.media, state) : 0;
    gl.uniform1i(locations.u_media, 0);
    gl.uniform1f(locations.u_hasMedia, aspect ? 1 : 0);
    gl.uniform1f(locations.u_mediaAspect, aspect || 1);
    gl.uniform1f(locations.u_contain, tuning.fit === "contain" ? 1 : 0);
    gl.uniform4fv(locations.u_colorBack, hexToRgba(tuning.colorBack));
    gl.uniform4fv(locations.u_colorHighlight, hexToRgba(tuning.colorHighlight));
    gl.uniform1f(locations.u_highlights, tuning.highlights);
    gl.uniform1f(locations.u_layering, tuning.layering);
    gl.uniform1f(locations.u_edges, tuning.edges);
    gl.uniform1f(locations.u_waves, tuning.waves);
    gl.uniform1f(locations.u_caustic, tuning.caustic);
    gl.uniform1f(locations.u_size, tuning.size);
    gl.uniform1f(locations.u_scale, tuning.scale);
  },
  dispose(gl, state) {
    if (state.texture) gl.deleteTexture(state.texture as WebGLTexture);
  },
};
