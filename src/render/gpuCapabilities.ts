import * as THREE from "three";

/**
 * The parts of WebGL2 that the cloud renderer needs, but which are not
 * available on every phone and tablet. In particular, WebGL2 can be present
 * while floating-point colour attachments are not renderable.
 */
export interface GpuCapabilities {
  /** A phone or a small touch screen, where fill rate is the limiting factor. */
  readonly compact: boolean;
  /** Half-float colour attachments can be rendered to. */
  readonly halfFloat: boolean;
  /** Full-float colour attachments can be rendered to. */
  readonly float: boolean;
  /** Linear filtering of 32-bit float textures is available. */
  readonly floatLinear: boolean;
  /** Safe colour attachment format for this context. */
  readonly colorType: THREE.TextureDataType;
  /** Safe format for the distance attachment (which needs more range). */
  readonly distanceType: THREE.TextureDataType;
  /** Use the smaller shader uniform profile on phones and low-limit drivers. */
  readonly compactShader: boolean;
  /** Driver limits, retained so startup diagnostics can explain a fallback. */
  readonly maxFragmentUniforms: number;
  readonly maxVertexUniforms: number;
}

let current: GpuCapabilities | null = null;

function compactDevice(): boolean {
  if (typeof window === "undefined") return false;
  const shortSide = Math.min(window.innerWidth, window.innerHeight);
  const touch = (navigator.maxTouchPoints || 0) > 0;
  return shortSide <= 800 || (touch && shortSide <= 1024);
}

/** Check the attachment itself, not just whether a driver advertises an extension. */
function renderable(gl: WebGL2RenderingContext, internalFormat: number, type: number): boolean {
  const texture = gl.createTexture();
  const framebuffer = gl.createFramebuffer();
  if (!texture || !framebuffer) {
    gl.deleteTexture(texture);
    gl.deleteFramebuffer(framebuffer);
    return false;
  }
  const oldTexture = gl.getParameter(gl.TEXTURE_BINDING_2D) as WebGLTexture | null;
  const oldFramebuffer = gl.getParameter(gl.FRAMEBUFFER_BINDING) as WebGLFramebuffer | null;
  let complete = false;
  try {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, 1, 1, 0, gl.RGBA, type, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    complete = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  } catch {
    complete = false;
  } finally {
    gl.bindFramebuffer(gl.FRAMEBUFFER, oldFramebuffer);
    gl.bindTexture(gl.TEXTURE_2D, oldTexture);
    gl.deleteFramebuffer(framebuffer);
    gl.deleteTexture(texture);
  }
  return complete;
}

function readCapabilities(gl: WebGL2RenderingContext): GpuCapabilities {
  const floatExtension = !!gl.getExtension("EXT_color_buffer_float");
  const halfExtension = floatExtension || !!gl.getExtension("EXT_color_buffer_half_float");
  // Some mobile drivers expose the extension but reject the corresponding
  // framebuffer. Probe both formats before making any of the large targets.
  const float = floatExtension && renderable(gl, gl.RGBA32F, gl.FLOAT);
  const halfFloat = halfExtension && renderable(gl, gl.RGBA16F, gl.HALF_FLOAT);
  const floatLinear = !!gl.getExtension("OES_texture_float_linear");
  const maxFragmentUniforms = gl.getParameter(gl.MAX_FRAGMENT_UNIFORM_VECTORS) as number;
  const maxVertexUniforms = gl.getParameter(gl.MAX_VERTEX_UNIFORM_VECTORS) as number;
  // The full cloud shader is intentionally larger than the minimum WebGL2
  // uniform budget. Use the matching compact profile before compiling it.
  const compactShader = compactDevice() || maxFragmentUniforms < 512 || maxVertexUniforms < 512;
  return {
    compact: compactDevice(),
    compactShader,
    maxFragmentUniforms,
    maxVertexUniforms,
    halfFloat,
    float,
    floatLinear,
    colorType: halfFloat ? THREE.HalfFloatType : float ? THREE.FloatType : THREE.UnsignedByteType,
    // Half float still has enough range for the storm-unit distances used by
    // the tornado pass. Full float is preferred when it is available.
    distanceType: float ? THREE.FloatType : halfFloat ? THREE.HalfFloatType : THREE.UnsignedByteType,
  };
}

/** Called as soon as the main renderer exists, before any render targets are made. */
export function setGpuCapabilities(renderer: THREE.WebGLRenderer): GpuCapabilities {
  current = readCapabilities(renderer.getContext() as WebGL2RenderingContext);
  return current;
}

function fallbackCapabilities(): GpuCapabilities {
  // This is only for non-browser tests or code which constructs a pass on its
  // own. The main renderer always calls setGpuCapabilities first.
  if (typeof document === "undefined") {
    return {
      compact: false,
      compactShader: false,
      maxFragmentUniforms: 4096,
      maxVertexUniforms: 4096,
      halfFloat: true,
      float: true,
      floatLinear: true,
      colorType: THREE.HalfFloatType,
      distanceType: THREE.FloatType,
    };
  }
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false }) as WebGL2RenderingContext | null;
  if (!gl) {
    return {
      compact: compactDevice(),
      compactShader: true,
      maxFragmentUniforms: 0,
      maxVertexUniforms: 0,
      halfFloat: false,
      float: false,
      floatLinear: false,
      colorType: THREE.UnsignedByteType,
      distanceType: THREE.UnsignedByteType,
    };
  }
  const result = readCapabilities(gl);
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return result;
}

/** Capabilities for the current device/context. */
export function gpuCapabilities(): GpuCapabilities {
  return (current ??= fallbackCapabilities());
}

/** Keep floating-point textures complete on devices without float linear filtering. */
export function safeTexture<T extends THREE.Texture>(texture: T): T {
  const caps = gpuCapabilities();
  if (texture.type === THREE.FloatType && !caps.floatLinear) {
    texture.minFilter = THREE.NearestFilter;
    texture.magFilter = THREE.NearestFilter;
    texture.generateMipmaps = false;
  }
  return texture;
}

/** Use an attachment format this WebGL context can actually render to. */
export function compatibleTargetType(requested: THREE.TextureDataType): THREE.TextureDataType {
  const caps = gpuCapabilities();
  if (requested === THREE.HalfFloatType && !caps.halfFloat) {
    return caps.float ? THREE.FloatType : THREE.UnsignedByteType;
  }
  if (requested === THREE.FloatType && !caps.float) {
    return caps.halfFloat ? THREE.HalfFloatType : THREE.UnsignedByteType;
  }
  return requested;
}

/**
 * Prepare a colour attachment for the current context. Byte colour targets use
 * sRGB storage so dark colours are not crushed; alpha and any auxiliary
 * attachments remain linear because they can contain distances or masks.
 */
export function safeColorTarget<T extends THREE.WebGLRenderTarget>(target: T): T {
  for (const texture of target.textures) safeTexture(texture);
  if (target.texture.type === THREE.UnsignedByteType) target.texture.colorSpace = THREE.SRGBColorSpace;
  return target;
}
