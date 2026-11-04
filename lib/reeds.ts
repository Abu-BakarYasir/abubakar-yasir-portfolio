/**
 * Reeded-glass refraction over a slow coral current, drawn with plain WebGL.
 *
 * Each vertical reed samples the scene at a slightly displaced position, the
 * way real fluted glass bends what is behind it, which is why the ribbons of
 * current break across the reeds instead of being painted stripes.
 *
 * It is careful about the device it runs on: the frame rate is capped, it stops
 * when off screen or in a background tab, it drops resolution if frames run
 * long, it survives a lost GPU context, and it draws a single still frame for
 * anyone who asked for reduced motion or reduced data.
 */

export type ReedsOptions = {
  /** Where the current gathers, as fractions of the canvas. */
  base?: [number, number];
  /** Called once the first frame is on screen, so the canvas can fade in. */
  onFirstFrame?: () => void;
};

export type ReedsEngine = {
  /** Moves the current. The light eases over rather than jumping. */
  setBase: (x: number, y: number) => void;
  /** Surges the current. Called as each word of an answer arrives. */
  pulse: (amount: number) => void;
  destroy: () => void;
};

const VERTEX = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

const FRAGMENT = `
precision highp float;
uniform vec2 uRes;
uniform float uRib,uT,uEnergy;
uniform vec2 uFocus;
const vec3 NAVY=vec3(.0784,.1294,.2392);
const vec3 SLATE=vec3(.337,.388,.522);
const vec3 CORAL=vec3(1.,.42,.357);
const vec3 PEACH=vec3(1.,.72,.62);
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<3;i++){v+=a*noise(p);p=p*2.03+vec2(11.3,7.1);a*=.5;}return v;}
vec3 scene(vec2 uv){
  float asp=uRes.x/uRes.y;
  vec2 p=vec2(uv.x*asp,uv.y);
  float t=uT*.06;
  vec2 w=vec2(fbm(p*1.15+vec2(t,-t*.7)),fbm(p*1.15+vec2(-t*.8,t*.9)+4.7));
  float y=uv.y+(w.y-.5)*.2;
  float band=smoothstep(.05,.27,y)*(1.-smoothstep(.27,.5,y))*.34+smoothstep(.58,.76,y)*(1.-smoothstep(.76,.95,y))*.5;
  vec3 col=mix(NAVY,SLATE,band);
  vec2 f=vec2(uFocus.x*asp,uFocus.y);
  vec2 d=p-f+(w-.5)*.55;
  d.y*=.62;
  float g=exp(-dot(d,d)*7.5);
  float e=1.+uEnergy*.5;
  float wide=exp(-dot(d,d)*2.6);
  col=mix(col,CORAL*.72+NAVY*.28,clamp(wide*.62,0.,1.));
  col=mix(col,CORAL,clamp(g*1.05*e,0.,1.));
  float flow=uT*.16;
  float ribbons=0.;
  for(int i=0;i<3;i++){
    float fi=float(i);
    float yl=f.y+(fi-1.)*.13+.17*sin(p.x*1.55+flow*(1.+fi*.3)+fi*2.1)+(w.x-.5)*.34;
    float dl=(p.y-yl)/(.018+.012*fi);
    ribbons+=exp(-dl*dl)*(.7-.14*fi);
  }
  ribbons*=wide;
  col=mix(col,CORAL,clamp(ribbons*.9,0.,1.));
  col=mix(col,PEACH,clamp(pow(g,3.)*.42+ribbons*ribbons*.75*e,0.,1.));
  return col;
}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes;uv.y=1.-uv.y;
  float rx=gl_FragCoord.x/uRib;
  float id=floor(rx);
  float c=fract(rx)*2.-1.;
  float bend=c*(.026+.012*hash(vec2(id,1.)));
  vec2 s=vec2(uv.x-bend,uv.y+(hash(vec2(id,2.))-.5)*.008);
  vec3 col=scene(s);
  float lum=dot(col,vec3(.3,.59,.11));
  float hi=pow(max(0.,1.-abs(c+.42)/.5),2.);
  float groove=smoothstep(.5,1.,c);
  col*=1.-groove*.34;
  col+=hi*(.035+.13*lum)*vec3(1.,.96,.92);
  col+=(hash(gl_FragCoord.xy+uT)-.5)/255.;
  gl_FragColor=vec4(col,1.);
}`;

const FRAME_MS = 32;
/** Below the desktop breakpoint the canvas is small, so it can afford sharper
 *  pixels and finer reeds, which also read better at phone size. */
const SMALL_CANVAS = 1024;

type Uniforms = Record<"uRes" | "uRib" | "uT" | "uEnergy" | "uFocus", WebGLUniformLocation | null>;

function buildProgram(gl: WebGLRenderingContext): Uniforms {
  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("Could not create shader");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) ?? "Shader failed to compile");
    }
    return shader;
  };

  const program = gl.createProgram();
  if (!program) throw new Error("Could not create program");
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) ?? "Program failed to link");
  }
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  return {
    uRes: gl.getUniformLocation(program, "uRes"),
    uRib: gl.getUniformLocation(program, "uRib"),
    uT: gl.getUniformLocation(program, "uT"),
    uEnergy: gl.getUniformLocation(program, "uEnergy"),
    uFocus: gl.getUniformLocation(program, "uFocus"),
  };
}

function wantsStillImage() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    ?.saveData;
  return reduced || Boolean(saveData);
}

/** Returns null when WebGL is unavailable. The CSS layers underneath still show. */
export function createReeds(canvas: HTMLCanvasElement, options: ReedsOptions = {}): ReedsEngine | null {
  const gl = canvas.getContext("webgl", {
    antialias: false,
    alpha: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;

  let uniforms: Uniforms;
  try {
    uniforms = buildProgram(gl);
  } catch {
    return null;
  }

  let base: [number, number] = options.base ?? [0.6, 0.44];
  const focus: [number, number] = [base[0], base[1]];
  let energy = 0;
  let phase = 8;
  let scale = 1;
  let quality = 1;
  let slowFrames = 0;
  let dirty = true;
  let visible = true;
  let lost = false;
  let destroyed = false;
  let still = wantsStillImage();
  let frame = 0;
  let last = 0;
  let announced = false;
  const start = performance.now();

  const resize = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const maxScale = width < SMALL_CANVAS ? 2 : 1.25;
    scale = Math.min(window.devicePixelRatio || 1, maxScale) * quality;
    const w = Math.max(1, Math.round(width * scale));
    const h = Math.max(1, Math.round(height * scale));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    dirty = false;
  };

  const draw = (now: number, dt: number) => {
    if (lost) return;
    if (dirty) resize();

    const seconds = (now - start) / 1000;
    const targetX = base[0] + (still ? 0 : Math.sin(seconds * 0.13) * 0.035);
    const targetY = base[1] + (still ? 0 : Math.cos(seconds * 0.1) * 0.035);
    if (still) {
      focus[0] = targetX;
      focus[1] = targetY;
    } else {
      focus[0] += (targetX - focus[0]) * 0.03;
      focus[1] += (targetY - focus[1]) * 0.03;
    }
    energy *= 0.95;
    phase += dt * (1 + energy * 5);

    gl.uniform2f(uniforms.uRes, canvas.width, canvas.height);
    gl.uniform1f(uniforms.uRib, (canvas.clientWidth < SMALL_CANVAS ? 9 : 12) * scale);
    gl.uniform1f(uniforms.uT, phase);
    gl.uniform1f(uniforms.uEnergy, energy);
    gl.uniform2f(uniforms.uFocus, focus[0], focus[1]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    if (!announced) {
      announced = true;
      options.onFirstFrame?.();
    }
  };

  const loop = (now: number) => {
    if (destroyed || still) return;
    frame = requestAnimationFrame(loop);
    if (!visible || document.hidden || lost || now - last < FRAME_MS) return;
    const gap = now - last;
    last = now;
    // Slow device: render fewer pixels rather than stutter. Long gaps are the
    // tab coming back from the background, not a slow frame.
    if (gap > 70 && gap < 1000 && ++slowFrames > 20 && quality > 0.5) {
      quality = 0.5;
      dirty = true;
    }
    draw(now, Math.min(0.1, gap / 1000));
  };

  const startLoop = () => {
    cancelAnimationFrame(frame);
    if (still) {
      draw(performance.now(), 0);
    } else {
      frame = requestAnimationFrame(loop);
    }
  };

  const resizeObserver = new ResizeObserver(() => {
    dirty = true;
    if (still) draw(performance.now(), 0);
  });
  resizeObserver.observe(canvas);

  const intersectionObserver = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
  });
  intersectionObserver.observe(canvas);

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const onMotionChange = () => {
    still = wantsStillImage();
    startLoop();
  };
  motionQuery.addEventListener("change", onMotionChange);

  const onContextLost = (event: Event) => {
    event.preventDefault();
    lost = true;
  };
  const onContextRestored = () => {
    try {
      uniforms = buildProgram(gl);
      lost = false;
      dirty = true;
      startLoop();
    } catch {
      lost = true;
    }
  };
  canvas.addEventListener("webglcontextlost", onContextLost);
  canvas.addEventListener("webglcontextrestored", onContextRestored);

  draw(performance.now(), 0);
  startLoop();

  return {
    setBase(x, y) {
      base = [x, y];
      if (still) draw(performance.now(), 0);
    },
    pulse(amount) {
      energy = Math.min(1, energy + amount);
    },
    destroy() {
      destroyed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
    },
  };
}
