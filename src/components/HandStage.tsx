import { useEffect, useRef, useState } from "react";

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG = `
precision mediump float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform float uTime;
uniform float uTurn;
uniform float uFrame;

void main() {
  vec4 texel = texture2D(uTex, vUv);
  vec3 color = texel.rgb;
  float alpha = texel.a;

  // Chroma key: kill a green-dominant background and suppress its spill.
  float dominance = color.g - max(color.r, color.b);
  float key = smoothstep(0.10, 0.32, dominance);
  float luma = dot(color, vec3(0.299, 0.587, 0.114));
  color = mix(color, vec3(luma), key * 0.55);
  alpha *= 1.0 - key;

  // The selected rotation frame warms/cools the hand very slightly.
  color *= 1.0 + uTurn * 0.028 + (uFrame - 0.5) * 0.006;
  color.r += uTurn * 0.010;

  // Slow studio-light breathing.
  color *= 0.997 + 0.006 * sin(uTime * 0.0009);

  // Premultiplied output for correct compositing over the beige page.
  gl_FragColor = vec4(color * alpha, alpha);
}
`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(log ?? "shader compile failed");
  }
  return shader;
}

export function HandStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const inner = innerRef.current;
    const canvas = canvasRef.current;
    if (!stage || !inner || !canvas) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext("webgl", {
        alpha: true,
        premultipliedAlpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      gl = null;
    }
    if (!gl) return;

    let program: WebGLProgram | null = null;
    let tex: WebGLTexture | null = null;
    let frameHandle = 0;
    let disposed = false;
    let visible = true;
    let pointerX = 0;
    let pointerY = 0;
    let hasPointer = false;
    let currentX = 0;
    let currentY = 0;
    let last = performance.now();
    let start = last;

    try {
      const vs = compile(gl, gl.VERTEX_SHADER, VERT);
      const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
      program = gl.createProgram();
      if (!program) throw new Error("program");
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program) ?? "link failed");
      }
    } catch {
      return;
    }

    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTex = gl.getUniformLocation(program, "uTex");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uTurn = gl.getUniformLocation(program, "uTurn");
    const uFrame = gl.getUniformLocation(program, "uFrame");
    gl.uniform1i(uTex, 0);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const image = new Image();
    image.decoding = "async";
    image.src = "./assets/hand.png";
    image.onload = () => {
      if (disposed || !gl) return;
      tex = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      resize();
      setReady(true);
      if (reduce) render(performance.now());
    };
    image.onerror = () => {
      /* the still image fallback stays visible */
    };

    const draw = (time: number) => {
      if (!gl || !program) return;
      const elapsed = time - start;
      const dt = Math.min(48, time - last);
      last = time;

      const idle = reduce ? 0 : 1;
      const idleX = Math.sin(elapsed * 0.00042) * 0.16 * idle;
      const idleY = Math.cos(elapsed * 0.00031) * 0.10 * idle;
      const tx = (hasPointer ? pointerX * 0.84 : 0) + idleX;
      const ty = (hasPointer ? pointerY * 0.7 : 0) + idleY;
      const ease = 1 - Math.pow(0.001, dt / 1000);
      currentX += (tx - currentX) * Math.min(1, ease * 1.9);
      currentY += (ty - currentY) * Math.min(1, ease * 1.9);

      // Quantised 65-frame scrub (0..64), no cross-fade.
      const frame = Math.round((Math.max(-1, Math.min(1, currentX)) * 0.5 + 0.5) * 64);
      const quantisedTurn = (frame / 64) * 2 - 1;

      const floatY = reduce ? 0 : Math.sin(elapsed * 0.00055) * 5;
      const rz = currentX * 1.4;
      inner.style.transform = `translate3d(${currentX * 12}px, ${floatY + currentY * 6}px, 0) rotateX(${
        -currentY * 3.5
      }deg) rotateY(${currentX * 10}deg) rotateZ(${rz}deg)`;

      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uTurn, quantisedTurn);
      gl.uniform1f(uFrame, frame / 64);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const loop = (time: number) => {
      if (disposed) return;
      if (visible) draw(time);
      frameHandle = requestAnimationFrame(loop);
    };

    function render(time: number) {
      draw(time);
    }

    const onPointer = (event: PointerEvent) => {
      hasPointer = true;
      pointerX = (event.clientX / window.innerWidth) * 2 - 1;
      pointerY = (event.clientY / window.innerHeight) * 2 - 1;
      if (reduce) {
        currentX = pointerX;
        currentY = pointerY;
        render(performance.now());
      }
    };
    const onLeave = () => {
      hasPointer = false;
      if (reduce) {
        currentX = 0;
        currentY = 0;
        render(performance.now());
      }
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
      },
      { rootMargin: "120px" },
    );
    io.observe(stage);

    if (!reduce) frameHandle = requestAnimationFrame(loop);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameHandle);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      ro.disconnect();
      io.disconnect();
      if (gl) {
        if (tex) gl.deleteTexture(tex);
        if (program) gl.deleteProgram(program);
        gl.deleteBuffer(buffer);
      }
    };
  }, []);

  return (
    <div className={`hand-stage${ready ? " is-ready" : ""}`} ref={stageRef} id="hand">
      <div className="hand-inner" ref={innerRef}>
        <canvas
          className="hand-canvas"
          ref={canvasRef}
          role="img"
          aria-label="A hand holding the sage-green Ostrel device"
        />
        <img
          className="hand-fallback"
          src="./assets/hand.png"
          alt="A hand holding the sage-green Ostrel device"
          width={820}
          height={840}
          fetchPriority="high"
        />
      </div>
    </div>
  );
}
