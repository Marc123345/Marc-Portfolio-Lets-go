"use client";

import React from 'react';
import PostShell, { Code, Note } from '@/components/blog/PostShell';
import ShaderRippleDemo, { FRAGMENT_SHADER } from '@/components/blog/ShaderRippleDemo';

export const SHADERS_IMAGE =
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=2000&q=80';

export default function ShadersPost() {
  return (
    <PostShell
      slug="glsl-shaders-in-react-interactive-images"
      title="Custom GLSL Shaders in React: Turning Boring Images into Interactive Fluid"
      description="Build a mouse-driven ripple effect on an image with a hand-written GLSL fragment shader and React, no 3D library needed. Includes a live demo with uniforms you can tweak in real time."
      date="December 2, 2026"
      isoDate="2026-12-02"
      readTime="11 min read"
      image={SHADERS_IMAGE}
      imageAlt="Smooth abstract waves of orange, pink, purple and blue flowing across the frame."
      faq={[
        {
          q: 'What is a GLSL shader?',
          a: 'GLSL is the programming language for small programs that run on the graphics card. A fragment shader runs once for every pixel on a canvas, in parallel, and decides that pixel’s colour. That is what makes per-pixel effects like ripples, distortion and colour splitting fast enough to run at 60 frames a second.',
        },
        {
          q: 'Do I need three.js or React Three Fiber to use shaders in React?',
          a: 'No. For a single flat effect on an image, plain WebGL takes a little over a hundred lines of setup and adds no dependencies to your bundle. three.js or React Three Fiber are worth it once you have 3D objects, cameras, lighting or several effects to manage.',
        },
        {
          q: 'What are shader uniforms?',
          a: 'Uniforms are values you pass from JavaScript into a shader, such as the time, the mouse position or a strength setting. They are the same for every pixel in a frame. Changing a uniform is how a React slider or a pointer event controls what the shader draws.',
        },
        {
          q: 'Do WebGL effects hurt page performance?',
          a: 'They can if they run all the time. Cap the pixel ratio at 2, stop drawing when the canvas is off screen, draw one triangle rather than a complex mesh, and keep per-frame values in refs instead of React state so components do not re-render 60 times a second.',
        },
      ]}
      cta={{
        heading: 'Want a site that people play with?',
        body: 'I build interactive pieces like this for launches, portfolios and product pages, with fallbacks so they stay fast and accessible. Tell me what you have in mind.',
      }}
      related={[
        {
          slug: 'multiplayer-cursors-in-react',
          title: 'Multiplayer Cursors in 50 Lines of React',
          blurb: 'See everyone else reading the same post, live.',
          image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=80',
        },
        {
          slug: 'microinteractions-motion-3d-2026',
          title: 'Microinteractions, Motion & 3D',
          blurb: 'Using motion with a purpose, and knowing when to switch it off.',
          image: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&w=2000&q=80',
        },
      ]}
    >
      <p>A photo on a web page just sits there. Put it on a canvas and run it through a shader, and it can bend, ripple and split into colours under the pointer like ink in water. I use effects like this on launch pages and portfolio heroes, and they’re a lot less code than most people expect. The demo below is one GLSL program of about 40 lines and a React component that mostly sets up the canvas and the sliders. No 3D library.</p>

      <p>Move your pointer across it, then drag the sliders.</p>

      <ShaderRippleDemo />

      <h2>How a fragment shader thinks</h2>

      <p>Normal drawing code says “put this shape here”. A fragment shader works the other way around. The graphics card runs it once for every pixel of the canvas, all in parallel, and each run answers one question: what colour should this pixel be?</p>

      <p>For an image effect, the answer is nearly always “the colour of the image at some other spot”. With no effect, each pixel reads the image at its own position and you get the photo back unchanged. Push that read position a little to the side and the image looks bent. Push it in a pattern of rings that spread out from the pointer, and you get ripples. That whole effect is the variable called <code>offset</code> in the shader below.</p>

      <h2>The shader</h2>

      <p>This is the exact code running in the demo, rendered from the same string the canvas compiles:</p>

      <Code label="ripple.frag (GLSL)">{FRAGMENT_SHADER}</Code>

      <p>Taking it a piece at a time:</p>

      <ul>
        <li><strong>The ripple list.</strong> <code>uRipples</code> holds the last 24 points where the pointer dropped a ripple: its position and the time it started. Old slots get reused, so the shader’s work stays fixed however much you move the mouse.</li>
        <li><strong>The travelling ring.</strong> <code>front</code> is how far the ring has spread (age × speed). <code>band</code> is a Gaussian bump that’s 1 right on the ring and falls to 0 either side, so only a thin circle of pixels moves.</li>
        <li><strong>The wave.</strong> <code>sin((dist - front) * uFreq)</code> makes the ring push pixels outward on one side and inward on the other, which reads as a ridge in water. <code>life</code> fades it as it ages.</li>
        <li><strong>Round rings on a wide canvas.</strong> Texture coordinates run 0 to 1 in both directions, even on a wide image. Multiplying the x distance by the aspect ratio keeps the rings circular instead of oval.</li>
        <li><strong>Colour split.</strong> The red, green and blue channels are read at slightly different offsets, scaled by <code>uChroma</code>. That fringe is what makes it look like light through water rather than a warped JPEG.</li>
      </ul>

      <h2>Wiring it into React</h2>

      <p>The React side has one rule that matters more than anything else: <strong>nothing that changes every frame goes in state</strong>. A shader redraws 60 or more times a second. If the time or the pointer position lived in <code>useState</code>, the component would re-render at that rate and the page would stutter. Per-frame data lives in refs, and the draw loop reads them directly.</p>

      <Code label="ShaderRippleDemo.tsx (trimmed)">{`const uniforms = useRef({ amp: 0.03, freq: 40, speed: 0.35, decay: 1.4, chroma: 0.6 });
const ripples = useRef(new Float32Array(24 * 3).fill(-1));

useEffect(() => {
  const gl = canvasRef.current.getContext('webgl');
  const program = createProgram(gl, VERTEX_SHADER, FRAGMENT_SHADER);
  loadTexture(gl, IMAGE);

  let raf;
  const frame = () => {
    raf = requestAnimationFrame(frame);
    gl.uniform1f(loc.time, performance.now() / 1000);
    gl.uniform1f(loc.amp, uniforms.current.amp);
    // …the other sliders
    gl.uniform3fv(loc.ripples, ripples.current);
    gl.drawArrays(gl.TRIANGLES, 0, 3); // one triangle covers the canvas
  };
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}, []);`}</Code>

      <p>The sliders are the one place state shows up. Each slider writes the new value into the ref, so the very next frame uses it, and into state, so the number next to the slider updates. React re-renders when you drag a slider, which is fine; it doesn’t re-render because time passed.</p>

      <p>The pointer handler converts the mouse position into 0–1 coordinates (flipping y, because WebGL counts from the bottom) and drops a new ripple into the next slot. It only adds one if 45 milliseconds have passed and the pointer moved a little, otherwise a slow mouse would stack dozens of ripples on one spot.</p>

      <h2>Details that make it production-ready</h2>

      <ul>
        <li><strong>One triangle, not two.</strong> A single oversized triangle covers the whole canvas and avoids the seam two triangles leave along the diagonal. It’s a tiny saving, but it’s the standard trick for full-screen effects.</li>
        <li><strong>Cap the pixel ratio at 2.</strong> A phone with a 3× screen would otherwise shade nine pixels for every CSS pixel. Nobody can see the difference past 2×.</li>
        <li><strong>Stop when it’s off screen.</strong> An <code>IntersectionObserver</code> pauses drawing when the canvas scrolls out of view.</li>
        <li><strong>Cross-origin images.</strong> WebGL refuses to read pixels from another domain unless that server allows it. Set <code>crossOrigin = &apos;anonymous&apos;</code> on the image and use a host that sends the right header, or serve the image yourself.</li>
        <li><strong>A real fallback.</strong> If the browser can’t create a WebGL context, the component renders the plain image with a caption. The page still makes sense.</li>
        <li><strong>Clean up.</strong> Browsers allow only a handful of WebGL contexts at once. When the component unmounts it cancels the loop and releases the context, so moving between pages doesn’t leak them.</li>
      </ul>

      <Note title="Accessibility">
        <p>The canvas has <code>role=&quot;img&quot;</code> and a label describing the picture and the effect, and the controls are ordinary range inputs, so they work with a keyboard and screen reader. The effect only moves when you move, and it settles within a few seconds, so it doesn’t run on its own for people sensitive to motion. If yours animates on its own, check <code>prefers-reduced-motion</code> and keep it still.</p>
      </Note>

      <h2>When to reach for a library instead</h2>

      <p>Plain WebGL is the right size for one flat effect on one image. Once you want 3D objects, a camera, lighting, post-processing or several effects layered together, three.js (or React Three Fiber, its React wrapper) saves far more time than it costs. The shader itself carries over almost unchanged; three.js will happily run your fragment shader on a plane.</p>

      <p>WebGPU now ships in all the major browser engines, at least on some platforms, and its shading language (WGSL) is where new work is heading. For an effect like this, WebGL still runs on more devices, and the ideas move over directly: a program per pixel, a texture to read from, uniforms to steer it.</p>

      <h2>Things to try</h2>

      <ul>
        <li>Push <code>uAmp</code> to the top and <code>uFreq</code> down low for slow, heavy swells.</li>
        <li>Set <code>uDecay</code> near zero and the ripples keep crossing the image until their slots are reused.</li>
        <li>Turn <code>uChroma</code> up past 1.5 for a glitchy, prismatic look that suits music and fashion sites.</li>
        <li>Swap the ripple math for <code>sin(vUv.y * 30.0 + uTime) * 0.01</code> on the x offset and you have a heat-haze effect in one line.</li>
      </ul>
    </PostShell>
  );
}
