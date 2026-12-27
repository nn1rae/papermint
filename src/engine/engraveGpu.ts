import { FORM_STEP, KIND_STEP, type FormCut, type Run } from './engrave';

const MAX_KINDS = 16;

interface GrainAtlas {
  atlas: Float32Array;
  across: number;
  down: number;
  activeCount: number;
  kindSlot: Int32Array;
  isCrossed: Int32Array;
  dense: number;
}

interface GpuState {
  canvas: HTMLCanvasElement;
  gl: WebGL2RenderingContext;
  maxTexSize: number;
  prog: WebGLProgram;
  texTones: WebGLTexture;
  texPlan: WebGLTexture;
  texGrains: WebGLTexture;
  uSize: WebGLUniformLocation | null;
  uDown: WebGLUniformLocation | null;
  uPitch: WebGLUniformLocation | null;
  uMesh: WebGLUniformLocation | null;
  uInvDense: WebGLUniformLocation | null;
  uInk: WebGLUniformLocation | null;
  uFoil: WebGLUniformLocation | null;
  uNumKinds: WebGLUniformLocation | null;
  uKindSlot: WebGLUniformLocation | null;
  uIsCrossed: WebGLUniformLocation | null;
  lastAtlas: GrainAtlas | null;
}

const VERT_SRC = `#version 300 es
const vec2 P[3] = vec2[](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(P[gl_VertexID], 0.0, 1.0);
}
`;

const FRAG_SRC = `#version 300 es
precision highp float;

uniform sampler2D uTones;
uniform sampler2D uPlan;
uniform sampler2D uGrains;
uniform vec2 uSize;
uniform int uDown;
uniform float uPitch;
uniform float uMesh;
uniform float uInvDense;
uniform vec3 uInk;
uniform float uFoil;
uniform int uNumKinds;
uniform int uKindSlot[${MAX_KINDS}];
uniform int uIsCrossed[${MAX_KINDS}];

out vec4 outColor;

float part(float v) {
  return clamp(v, 0.0, 1.0);
}

float jsRound(float v) {
  return floor(v + 0.5);
}

float lineInk(float away, float gap, float pitch, float dark) {
  float spare = part((gap / pitch - 1.4) / 0.6);
  float wide = (dark * gap) / (1.0 + spare) * 0.5;
  float near = wide - away * gap;
  float between = wide * spare - (0.5 - away) * gap;
  return max(part(near + 0.5), part(spare * 3.0) * part(between + 0.5));
}

float dashInk(float along, float gap, float lng) {
  if (lng >= 1.0) return 1.0;
  return part((lng - 2.0 * abs(along - jsRound(along))) * gap + 0.5) * part(lng * 5.0);
}

float lockWave(float phase) {
  float v = phase * uInvDense;
  return 15.0 * (sin(v * 0.83) + sin(v * 0.37 + 2.0));
}

void main() {
  float px = floor(gl_FragCoord.x);
  float py = uSize.y - 1.0 - floor(gl_FragCoord.y);
  vec2 uv = (vec2(px, py) + 0.5) / uSize;

  float greyVal = texture(uTones, uv).r * 255.0;
  vec4 plan = texture(uPlan, uv);
  float solid = plan.b;
  float rest = 1.0 - solid - plan.r;
  float mark = solid;

  if (rest > 0.04) {
    float rest255 = 255.0 - plan.r * 255.0 - plan.b * 255.0;
    int kind = 0;
    if (rest255 > 9.0) {
      kind = min(uNumKinds - 1, int(jsRound((plan.g * 255.0 * 255.0) / rest255 / ${KIND_STEP.toFixed(1)})));
    }
    int slot = uKindSlot[kind];
    if (slot < 0) {
      float dark = part(1.0 - (greyVal / 255.0 - 0.13) * 1.19);
      float wide = (1.0 - sqrt(1.0 - dark)) * uMesh;
      float near = min(abs(mod(px, uMesh) + 0.5 - uMesh * 0.5), abs(mod(py, uMesh) + 0.5 - uMesh * 0.5));
      mark += rest * min(wide, part(wide * 0.5 - near + 0.5));
    } else {
      vec2 g = vec2(px, py) * ${(1 / FORM_STEP).toFixed(4)};
      ivec2 c = ivec2(floor(g));
      vec2 f = g - vec2(c);
      int yBase = slot * uDown;
      vec4 v00 = texelFetch(uGrains, ivec2(c.x, yBase + c.y), 0);
      vec4 v10 = texelFetch(uGrains, ivec2(c.x + 1, yBase + c.y), 0);
      vec4 v01 = texelFetch(uGrains, ivec2(c.x, yBase + c.y + 1), 0);
      vec4 v11 = texelFetch(uGrains, ivec2(c.x + 1, yBase + c.y + 1), 0);
      vec4 m = mix(mix(v00, v01, f.y), mix(v10, v11, f.y), f.x);

      bool crossed = uIsCrossed[kind] != 0;
      float gVal = greyVal;
      if (!crossed) {
        float w00 = lockWave(v00.x);
        float w10 = lockWave(v10.x);
        float w01 = lockWave(v01.x);
        float w11 = lockWave(v11.x);
        gVal += mix(mix(w00, w01, f.y), mix(w10, w11, f.y), f.x);
      }
      float grey = jsRound(clamp(gVal, 0.0, 255.0));
      float dark = part(1.0 - (grey / 255.0 - 0.13) * 1.19);
      float rowsW = max(min(dark, 0.36), 1.0 - sqrt(1.0 - dark));
      float crossW = 1.0 - (1.0 - dark) / max(1e-3, 1.0 - rowsW);
      float s0 = max(rowsW, 0.27);
      float s1 = rowsW / 0.27;
      float s2 = max(crossW, 0.27);
      float s3 = crossW / 0.27;

      float level = clamp(ceil(m.y), -20.0, 20.0);
      float open = level - m.y;
      float gap = uPitch * (1.0 + open * (0.656 + 0.344 * open));
      float at1 = m.x * exp2(-level);
      float row = jsRound(at1);
      float pr;
      if (crossed) {
        float level2 = clamp(ceil(m.w), -20.0, 20.0);
        float open2 = level2 - m.w;
        float gap2 = uPitch * (1.0 + open2 * (0.656 + 0.344 * open2));
        float at2 = m.z * exp2(-level2);
        float row2 = jsRound(at2);
        float odd1 = float(int(row) & 1) * 0.5;
        float odd2 = float(int(row2) & 1) * 0.5;
        float rInk = lineInk(abs(at1 - row), gap, uPitch, s0) * dashInk(at2 * 0.5 + odd1, gap2, s1);
        float cInk = s3 < 0.02 ? 0.0 : lineInk(abs(at2 - row2), gap2, uPitch, s2) * dashInk(at1 * 0.5 + odd2, gap, s3);
        pr = max(rInk, cInk);
      } else {
        pr = lineInk(abs(at1 - row), gap, uPitch, dark);
      }
      mark += rest * pr;
    }
  }

  float a = clamp(uFoil > 0.5 ? 1.0 - mark : mark, 0.0, 1.0);
  outColor = vec4((uInk / 255.0) * a, a);
}
`;

let state: GpuState | null = null;
let gpuUnavailable = false;

/** Small LRU cache so Sitter's still/blink/talk poses reuse one computed grain atlas. */
interface CachedAtlas {
  grains: FormCut['grains'];
  key: string;
  atlas: GrainAtlas;
}
const ATLAS_LRU_MAX = 4;
const atlasCache: CachedAtlas[] = [];
let scratchPhase = new Float32Array(0);

function initGpu(): GpuState | null {
  if (gpuUnavailable) return null;
  if (state) return state;
  if (typeof document === 'undefined') return null;

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: true,
      preserveDrawingBuffer: true,
    });
    if (!gl) {
      gpuUnavailable = true;
      return null;
    }

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) throw new Error('shader');
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        const log = gl.getShaderInfoLog(sh);
        gl.deleteShader(sh);
        throw new Error(log || 'compile');
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    const prog = gl.createProgram();
    if (!prog) throw new Error('program');
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      const log = gl.getProgramInfoLog(prog);
      gl.deleteProgram(prog);
      throw new Error(log || 'link');
    }

    const mkTex = (unit: number, filter: number) => {
      const tex = gl.createTexture();
      if (!tex) throw new Error('texture');
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
      return tex;
    };

    gl.useProgram(prog);
    gl.disable(gl.BLEND);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);

    const texTones = mkTex(0, gl.LINEAR);
    const texPlan = mkTex(1, gl.NEAREST);
    const texGrains = mkTex(2, gl.NEAREST);

    gl.uniform1i(gl.getUniformLocation(prog, 'uTones'), 0);
    gl.uniform1i(gl.getUniformLocation(prog, 'uPlan'), 1);
    gl.uniform1i(gl.getUniformLocation(prog, 'uGrains'), 2);

    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      state = null;
    });

    state = {
      canvas,
      gl,
      maxTexSize: gl.getParameter(gl.MAX_TEXTURE_SIZE) as number,
      prog,
      texTones,
      texPlan,
      texGrains,
      uSize: gl.getUniformLocation(prog, 'uSize'),
      uDown: gl.getUniformLocation(prog, 'uDown'),
      uPitch: gl.getUniformLocation(prog, 'uPitch'),
      uMesh: gl.getUniformLocation(prog, 'uMesh'),
      uInvDense: gl.getUniformLocation(prog, 'uInvDense'),
      uInk: gl.getUniformLocation(prog, 'uInk'),
      uFoil: gl.getUniformLocation(prog, 'uFoil'),
      uNumKinds: gl.getUniformLocation(prog, 'uNumKinds'),
      uKindSlot: gl.getUniformLocation(prog, 'uKindSlot'),
      uIsCrossed: gl.getUniformLocation(prog, 'uIsCrossed'),
      lastAtlas: null,
    };
    return state;
  } catch {
    gpuUnavailable = true;
    return null;
  }
}

function getGrainAtlas(
  width: number,
  height: number,
  { pitch, place: [left, top, scale], grains }: FormCut,
  presentMask: number
): GrainAtlas {
  const key = `${width}|${height}|${left}|${top}|${scale}|${pitch}|${presentMask}`;
  for (let i = 0; i < atlasCache.length; i++) {
    const entry = atlasCache[i];
    if (entry.grains === grains && entry.key === key) {
      if (i > 0) {
        atlasCache.splice(i, 1);
        atlasCache.unshift(entry);
      }
      return entry.atlas;
    }
  }

  const across = Math.ceil(width / FORM_STEP) + 1;
  const down = Math.ceil(height / FORM_STEP) + 1;
  const cells = across * down;
  const dense = scale / pitch;
  const fineRaw = (dense - 0.3) * 1.6;
  const fine = fineRaw < 0 ? 0 : fineRaw > 1 ? 1 : fineRaw;
  const invScaleStep = FORM_STEP / scale;
  const crowdFactor = pitch / FORM_STEP;

  const kindSlot = new Int32Array(MAX_KINDS).fill(-1);
  const isCrossed = new Int32Array(MAX_KINDS);
  const activeKinds: number[] = [];

  for (let k = 0; k < grains.length; k++) {
    const g = grains[k];
    if (!g || (presentMask & (1 << k)) === 0) continue;
    kindSlot[k] = activeKinds.length;
    if (g.length > 1) isCrossed[k] = 1;
    activeKinds.push(k);
  }

  const activeCount = activeKinds.length;
  const atlas = new Float32Array(Math.max(1, activeCount) * cells * 4);
  if (scratchPhase.length < cells) scratchPhase = new Float32Array(cells);
  const tmp = scratchPhase;

  const fillRun = (run: Run, slot: number, chPhase: number, chCrowd: number) => {
    for (let j = 0; j < down; j++) {
      const gy = top + j * invScaleStep;
      const r = j * across;
      for (let i = 0; i < across; i++) {
        tmp[r + i] = run(left + i * invScaleStep, gy, fine) * dense;
      }
    }
    const base = slot * cells;
    for (let j = 0; j < down; j++) {
      const above = j > 0 ? j - 1 : 0;
      const below = j < down - 1 ? j + 1 : down - 1;
      const dyDiv = 1 / (below - above || 1);
      const r = j * across;
      const aboveR = above * across;
      const belowR = below * across;
      for (let i = 0; i < across; i++) {
        const before = i > 0 ? i - 1 : 0;
        const after = i < across - 1 ? i + 1 : across - 1;
        const dx = (tmp[r + after] - tmp[r + before]) / (after - before || 1);
        const dy = (tmp[belowR + i] - tmp[aboveR + i]) * dyDiv;
        const o = (base + r + i) * 4;
        atlas[o + chPhase] = tmp[r + i];
        atlas[o + chCrowd] = Math.log2(Math.sqrt(dx * dx + dy * dy) * crowdFactor + 1e-3);
      }
    }
  };

  for (let slot = 0; slot < activeCount; slot++) {
    const k = activeKinds[slot];
    const grain = grains[k]!;
    fillRun(grain[0], slot, 0, 1);
    if (grain[1]) fillRun(grain[1], slot, 2, 3);
  }

  const built: GrainAtlas = { atlas, across, down, activeCount, kindSlot, isCrossed, dense };
  atlasCache.unshift({ grains, key, atlas: built });
  if (atlasCache.length > ATLAS_LRU_MAX) atlasCache.pop();
  return built;
}

/**
 * Renders an `engraveForm` picture on the GPU and returns a freshly snapshotted offscreen canvas,
 * or `null` if WebGL2 is unavailable (caller falls back to CPU `engraveForm`).
 */
export function engraveFormGpu(
  tonesImg: HTMLImageElement,
  planImg: HTMLImageElement,
  width: number,
  height: number,
  cut: FormCut,
  presentMask: number
): HTMLCanvasElement | null {
  if (cut.grains.length > MAX_KINDS) return null;
  const gpu = initGpu();
  if (!gpu) return null;
  if (width > gpu.maxTexSize || height > gpu.maxTexSize) return null;

  const atlasData = getGrainAtlas(width, height, cut, presentMask);
  const texRows = Math.max(1, atlasData.activeCount) * atlasData.down;
  if (atlasData.across > gpu.maxTexSize || texRows > gpu.maxTexSize) return null;

  const { gl, canvas } = gpu;
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  gl.viewport(0, 0, width, height);

  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, gpu.texTones);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tonesImg);

  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, gpu.texPlan);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, planImg);

  if (gpu.lastAtlas !== atlasData) {
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, gpu.texGrains);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, atlasData.across, texRows, 0, gl.RGBA, gl.FLOAT, atlasData.atlas);
    gpu.lastAtlas = atlasData;
  }

  gl.uniform2f(gpu.uSize, width, height);
  gl.uniform1i(gpu.uDown, atlasData.down);
  gl.uniform1f(gpu.uPitch, cut.pitch);
  gl.uniform1f(gpu.uMesh, Math.round(cut.pitch));
  gl.uniform1f(gpu.uInvDense, 1 / atlasData.dense);
  gl.uniform3f(gpu.uInk, cut.ink[0], cut.ink[1], cut.ink[2]);
  gl.uniform1f(gpu.uFoil, cut.foil ? 1 : 0);
  gl.uniform1i(gpu.uNumKinds, cut.grains.length);
  gl.uniform1iv(gpu.uKindSlot, atlasData.kindSlot);
  gl.uniform1iv(gpu.uIsCrossed, atlasData.isCrossed);

  gl.drawArrays(gl.TRIANGLES, 0, 3);

  const out = document.createElement('canvas');
  out.width = width;
  out.height = height;
  out.getContext('2d')?.drawImage(canvas, 0, 0);
  return out;
}
