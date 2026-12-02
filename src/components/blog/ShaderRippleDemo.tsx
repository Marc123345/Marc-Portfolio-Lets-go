"use client";

import React, { useEffect, useRef, useState } from 'react';

/*
  Interactive demo for /blog/glsl-shaders-in-react-interactive-images.
  Plain WebGL 1, no libraries: one full-canvas triangle, one texture, one fragment shader.
  Moving the pointer drops ripples; the sliders feed the shader's uniforms live.
*/

const IMAGE =
  'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1600&q=80';

const MAX_RIPPLES = 24;

export const VERTEX_SHADER = `attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

export const FRAGMENT_SHADER = `precision highp float;

uniform sampler2D uImage;
uniform float uTime;
uniform float uAspect;   // canvas width / height
uniform float uAmp;      // how far pixels get pushed
uniform float uFreq;     // rings per unit of distance
uniform float uSpeed;    // how fast the ring travels
uniform float uDecay;    // how quickly a ripple dies
uniform float uChroma;   // red/blue split
uniform vec3 uRipples[${MAX_RIPPLES}]; // x, y, start time (-1 = unused)

varying vec2 vUv;

void main() {
  vec2 offset = vec2(0.0);
  float shine = 0.0;

  for (int i = 0; i < ${MAX_RIPPLES}; i++) {
    vec3 r = uRipples[i];
    float age = uTime - r.z;
    if (r.z < 0.0 || age > 5.0) continue;

    vec2 d = vUv - r.xy;
    d.x *= uAspect;                    // keep the rings round
    float dist = length(d);
    float front = age * uSpeed;        // radius of the travelling ring
    float band = exp(-pow((dist - front) * 7.0, 2.0));
    float life = exp(-uDecay * age);
    float wave = sin((dist - front) * uFreq) * band * life;

    offset += (d / max(dist, 0.0001)) * wave * uAmp;
    shine += wave;
  }
  offset.x /= uAspect;

  float r = texture2D(uImage, vUv + offset * (1.0 + uChroma)).r;
  float g = texture2D(uImage, vUv + offset).g;
  float b = texture2D(uImage, vUv + offset * (1.0 - uChroma)).b;
  gl_FragColor = vec4(vec3(r, g, b) + shine * 0.12, 1.0);
}`;

type Uniforms = { amp: number; freq: number; speed: number; decay: number; chroma: number };

const DEFAULTS: Uniforms = { amp: 0.03, freq: 40, speed: 0.35, decay: 1.4, chroma: 0.6 };

const CONTROLS: { key: keyof Uniforms; label: string; min: number; max: number; step: number }[] = [
  { key: 'amp', label: 'uAmp', min: 0, max: 0.1, step: 0.001 },
  { key: 'freq', label: 'uFreq', min: 5, max: 120, step: 1 },
  { key: 'speed', label: 'uSpeed', min: 0.05, max: 1.2, step: 0.01 },
  { key: 'decay', label: 'uDecay', min: 0.2, max: 5, step: 0.05 },
  { key: 'chroma', label: 'uChroma', min: 0, max: 2, step: 0.05 },
];

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader error');
  return s;
}

export default function ShaderRippleDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const uniformsRef = useRef<Uniforms>({ ...DEFAULTS });
  const ripplesRef = useRef(new Float32Array(MAX_RIPPLES * 3).fill(-1));
  const nextRef = useRef(0);
  const addRef = useRef<(x: number, y: number) => void>(() => {});
  const [values, setValues] = useState<Uniforms>(DEFAULTS);
  const [aspect, setAspect] = useState(1.5);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false });
    if (!gl) {
      setFailed(true);
      return;
    }

    let program: WebGLProgram;
    try {
      program = gl.createProgram()!;
      gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER));
      gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('link failed');
    } catch {
      setFailed(true);
      return;
    }
    gl.useProgram(program);

    // One triangle that covers the whole canvas.
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const loc = (n: string) => gl.getUniformLocation(program, n);
    const u = {
      time: loc('uTime'), aspect: loc('uAspect'), amp: loc('uAmp'), freq: loc('uFreq'),
      speed: loc('uSpeed'), decay: loc('uDecay'), chroma: loc('uChroma'), ripples: loc('uRipples[0]'),
    };

    const start = performance.now();
    const now = () => (performance.now() - start) / 1000;
    let ready = false;
    let visible = true;
    let raf = 0;

    addRef.current = (x, y) => {
      const r = ripplesRef.current;
      const i = nextRef.current;
      r[i * 3] = x;
      r[i * 3 + 1] = y;
      r[i * 3 + 2] = now();
      nextRef.current = (i + 1) % MAX_RIPPLES;
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      setAspect(img.naturalWidth / img.naturalHeight);
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      ready = true;
      addRef.current(0.5, 0.5);
    };
    img.onerror = () => setFailed(true);
    img.src = IMAGE;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!ready || !visible) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      const v = uniformsRef.current;
      gl.uniform1f(u.time, now());
      gl.uniform1f(u.aspect, w / h);
      gl.uniform1f(u.amp, v.amp);
      gl.uniform1f(u.freq, v.freq);
      gl.uniform1f(u.speed, v.speed);
      gl.uniform1f(u.decay, v.decay);
      gl.uniform1f(u.chroma, v.chroma);
      gl.uniform3fv(u.ripples, ripplesRef.current);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    raf = requestAnimationFrame(frame);

    // Stop drawing while the demo is scrolled out of view.
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  // Pointer → ripple, at most one every 45 ms and only after the pointer has moved a bit.
  const last = useRef({ x: -1, y: -1, t: 0 });
  const toUv = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: (e.clientX - rect.left) / rect.width, y: 1 - (e.clientY - rect.top) / rect.height };
  };
  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const p = toUv(e);
    const l = last.current;
    const t = performance.now();
    if (t - l.t < 45 || Math.hypot(p.x - l.x, p.y - l.y) < 0.02) return;
    last.current = { ...p, t };
    addRef.current(p.x, p.y);
  };
  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const p = toUv(e);
    addRef.current(p.x, p.y);
  };

  const set = (key: keyof Uniforms, value: number) => {
    uniformsRef.current = { ...uniformsRef.current, [key]: value };
    setValues(uniformsRef.current);
  };

  const reset = () => {
    uniformsRef.current = { ...DEFAULTS };
    setValues(uniformsRef.current);
  };

  if (failed) {
    return (
      <figure className="not-prose my-10">
        <img src={IMAGE} alt="Red, orange and blue ink spreading through water." className="block w-full h-auto" />
        <figcaption className="mt-3 text-sm text-white/50">
          Your browser didn&rsquo;t give this page a WebGL context, so here&rsquo;s the still image the shader runs on.
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="not-prose my-10">
      <div className="ui-card overflow-hidden p-0">
        <canvas
          ref={canvasRef}
          onPointerMove={onMove}
          onPointerDown={onDown}
          role="img"
          aria-label="Ink spreading through water. Moving the pointer over it sends ripples through the image."
          className="block w-full cursor-crosshair touch-pan-y"
          style={{ aspectRatio: String(aspect) }}
        />
        <div className="p-5 md:p-6 border-t border-white/10">
          <div className="flex items-center justify-between gap-4 mb-5">
            <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-white/50">Uniforms · live</p>
            <div className="flex gap-2">
              <button type="button" className="ui-btn ui-btn-secondary ui-btn-sm" onClick={() => addRef.current(0.5, 0.5)}>
                Drop a ripple
              </button>
              <button type="button" className="ui-btn ui-btn-secondary ui-btn-sm" onClick={reset}>
                Reset
              </button>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
            {CONTROLS.map((c) => (
              <label key={c.key} className="block">
                <span className="flex justify-between font-mono text-xs text-white/70 mb-1.5">
                  <span>{c.label}</span>
                  <span className="text-[#A3D1FF]">{values[c.key].toFixed(c.step < 0.01 ? 3 : c.step < 1 ? 2 : 0)}</span>
                </span>
                <input
                  type="range"
                  min={c.min}
                  max={c.max}
                  step={c.step}
                  value={values[c.key]}
                  onChange={(e) => set(c.key, Number(e.target.value))}
                  className="w-full accent-[#A3D1FF]"
                />
              </label>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-white/50">
        Move your pointer over the image, or tap it on a phone. The sliders write straight into the shader&rsquo;s uniforms every frame.
      </figcaption>
    </figure>
  );
}
