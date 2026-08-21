import { useEffect, useRef } from 'react';

type Ripple = { x: number; y: number; born: number };

const vertexShader = `
  attribute vec2 position;
  void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

const fragmentShader = `
  precision highp float;
  uniform vec2 u_resolution;
  uniform vec2 u_pointer;
  uniform float u_time;
  uniform float u_pointerStrength;
  uniform vec2 u_pointerVelocity;
  uniform vec4 u_ripples[6];

  mat2 rotate(float a) { float s = sin(a), c = cos(a); return mat2(c, -s, s, c); }
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float value = 0.0, amplitude = 0.5;
    for (int i = 0; i < 4; i++) { value += amplitude * noise(p); p = p * 2.03 + 17.1; amplitude *= 0.5; }
    return value;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
    float t = u_time * 0.022;
    float pointerDistance = distance(uv, u_pointer);
    float pointerWave = exp(-pointerDistance * 16.0) * u_pointerStrength;
    vec2 flow = vec2(
      fbm(p * 1.55 + vec2(t * 0.45, -t * 0.22)),
      fbm(p * 1.55 + vec2(-t * 0.28, t * 0.4))
    ) - 0.5;
    p += flow * 0.58;
    p += normalize(p + 0.001) * sin(length(p) * 8.0 - t * 4.0) * 0.025;
    p += normalize(p - (u_pointer - 0.5) * vec2(u_resolution.x / u_resolution.y, 1.0) + 0.001) * pointerWave * 0.1;
    p += u_pointerVelocity * pointerWave * 0.12;

    for (int i = 0; i < 6; i++) {
      float age = u_time - u_ripples[i].z;
      float rippleDistance = distance(uv, u_ripples[i].xy);
      float ring = exp(-pow((rippleDistance - age * 0.22) * 26.0, 2.0)) * exp(-age * 0.85);
      p += normalize(p - (u_ripples[i].xy - 0.5) + 0.001) * ring * 0.045;
    }

    float waves = fbm(p * 2.25 + vec2(t * 0.7, -t * 0.35));
    waves += 0.35 * fbm(p * 5.0 + flow * 1.8 - t * 0.28);
    float ridges = pow(abs(sin((p.x * 3.0 + p.y * 2.2 + waves * 2.8) * 3.14159)), 7.0);
    float highlight = smoothstep(0.42, 0.92, waves) * 0.68 + ridges * 0.3;
    highlight += pointerWave * 0.58;
    vec3 deep = vec3(0.035, 0.006, 0.014);
    vec3 wine = vec3(0.24, 0.012, 0.08);
    vec3 magenta = vec3(0.72, 0.035, 0.27);
    vec3 rose = vec3(1.0, 0.34, 0.56);
    vec3 color = mix(deep, wine, smoothstep(0.08, 0.58, waves));
    color = mix(color, magenta, smoothstep(0.48, 0.82, waves));
    color += rose * highlight * 0.2;
    color *= 0.78 + 0.22 * smoothstep(0.0, 0.9, 1.0 - length(p) * 0.34);
    color += vec3(1.0, 0.12, 0.38) * pointerWave * 0.2;

    float trail = exp(-distance(uv, u_pointer - u_pointerVelocity * 7.0) * 22.0) * length(u_pointerVelocity) * 3.0;
    color += vec3(1.0, 0.22, 0.48) * trail * 0.08;
    gl_FragColor = vec4(color, 1.0);
  }
`;

function createShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

export default function LiquidGoldBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext('webgl', { antialias: false, alpha: true });
    if (!canvas || !gl) return;

    const vertex = createShader(gl, gl.VERTEX_SHADER, vertexShader);
    const fragment = createShader(gl, gl.FRAGMENT_SHADER, fragmentShader);
    if (!vertex || !fragment) return;
    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.clearColor(0.055, 0.008, 0.024, 0);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const resolution = gl.getUniformLocation(program, 'u_resolution');
    const pointer = gl.getUniformLocation(program, 'u_pointer');
    const time = gl.getUniformLocation(program, 'u_time');
    const pointerStrength = gl.getUniformLocation(program, 'u_pointerStrength');
    const pointerVelocity = gl.getUniformLocation(program, 'u_pointerVelocity');
    const rippleLocations = Array.from({ length: 6 }, (_, index) => gl.getUniformLocation(program, `u_ripples[${index}]`));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, reducedMotion ? 1 : 1.5);
    const pointerState = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5, strength: 0, targetStrength: 0, velocityX: 0, velocityY: 0 };
    const ripples: Ripple[] = [];
    let frame = 0;
    let start = performance.now();

    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * pixelRatio);
      canvas.height = Math.floor(window.innerHeight * pixelRatio);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const move = (event: PointerEvent) => {
      pointerState.targetX = event.clientX / window.innerWidth;
      pointerState.targetY = 1 - event.clientY / window.innerHeight;
      pointerState.targetStrength = 1;
      pointerState.velocityX = (pointerState.targetX - pointerState.x) * 0.16;
      pointerState.velocityY = (pointerState.targetY - pointerState.y) * 0.16;
    };
    const down = (event: PointerEvent) => {
      ripples.push({ x: event.clientX / window.innerWidth, y: 1 - event.clientY / window.innerHeight, born: (performance.now() - start) / 1000 });
      if (ripples.length > 6) ripples.shift();
      pointerState.targetStrength = 1.6;
    };
    const leave = () => { pointerState.targetStrength = 0; };
    const render = (now: number) => {
      const elapsed = (now - start) / 1000;
      pointerState.x += (pointerState.targetX - pointerState.x) * 0.055;
      pointerState.y += (pointerState.targetY - pointerState.y) * 0.055;
      pointerState.strength += (pointerState.targetStrength - pointerState.strength) * 0.045;
      pointerState.velocityX *= 0.93;
      pointerState.velocityY *= 0.93;
      gl.uniform2f(resolution, canvas.width, canvas.height);
      gl.uniform2f(pointer, pointerState.x, pointerState.y);
      gl.uniform1f(time, reducedMotion ? 0 : elapsed);
      gl.uniform1f(pointerStrength, pointerState.strength);
      gl.uniform2f(pointerVelocity, pointerState.velocityX, pointerState.velocityY);
      gl.clear(gl.COLOR_BUFFER_BIT);
      rippleLocations.forEach((location, index) => {
        const ripple = ripples[index];
        gl.uniform4f(location, ripple?.x ?? 0, ripple?.y ?? 0, ripple?.born ?? -10, ripple ? 1 : 0);
      });
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      frame = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });
    window.addEventListener('pointerleave', leave, { passive: true });
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerleave', leave);
      gl.deleteProgram(program);
    };
  }, []);

  return <canvas ref={canvasRef} className="liquid-ink-background" aria-hidden="true" />;
}