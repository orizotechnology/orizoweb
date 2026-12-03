"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

/* ── Code that "streams" through the terminal panel ───────────── */
const CODE_LINES = [
  "class OrizoAgent {",
  "  constructor(model) {",
  "    this.model = model;",
  "    this.tasks = [];",
  "  }",
  "  async plan(requirement) {",
  "    const spec = await this.analyze(requirement);",
  "    return this.decompose(spec);",
  "  }",
  "  async build(task) {",
  "    const code = this.model.generate(task);",
  "    await this.test(code);",
  "    return this.deploy(code);",
  "  }",
  "}",
  "",
  "const agent = new OrizoAgent('gpt');",
  "agent.plan('business-platform')",
  "  .then(tasks => agent.run(tasks));",
  "// ✓ tests passing — 24/24",
  "// ✓ build succeeded",
  "// ✓ deployed to production",
];

/* ── Dynamic code texture (scrolling terminal) ─────────────────── */
function makeCodeCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 640;
  return canvas;
}

function drawCode(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  scroll: number,
  cursorOn: boolean
) {
  // terminal background
  const bg = ctx.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0, "#111827");
  bg.addColorStop(1, "#0b1120");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // window dots
  const dots = ["#ef4444", "#f59e0b", "#22c55e"];
  dots.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(24 + i * 22, 26, 7, 0, Math.PI * 2);
    ctx.fill();
  });

  // code text
  ctx.font = "20px 'JetBrains Mono', Consolas, monospace";
  ctx.textBaseline = "top";
  const lineH = 30;
  const total = CODE_LINES.length;
  const start = Math.floor(scroll) % total;

  for (let row = 0; row < 18; row++) {
    const lineIdx = (start + row) % total;
    const text = CODE_LINES[lineIdx];
    const y = 56 + row * lineH;
    if (y > height - 20) break;

    // syntax coloring
    let color = "#94a3b8"; // default slate
    if (text.includes("//") || text.trim().startsWith("//")) color = "#22c55e";
    else if (/class|const|new|async|await|return|constructor/.test(text)) color = "#f97316"; // orange keywords
    else if (/✓/.test(text)) color = "#22c55e";
    ctx.fillStyle = color;
    ctx.fillText(text.padEnd(1), 24, y, width - 48);
  }

  // blinking cursor
  if (cursorOn) {
    const y = 56 + 17 * lineH;
    ctx.fillStyle = "#f97316";
    ctx.fillRect(24, y, 12, 22);
  }
}

/* ── Sprite texture for a single code symbol ───────────────────── */
function makeSymbolTexture(symbol: string, color: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  ctx.font = "bold 84px 'JetBrains Mono', Consolas, monospace";
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = color;
  ctx.shadowBlur = 18;
  ctx.fillText(symbol, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/* ── The main scene ────────────────────────────────────────────── */
function AgentCodingScene() {
  const root = useRef<THREE.Group>(null);
  const terminal = useRef<THREE.Mesh>(null);
  const lineGroup = useRef<THREE.Group>(null);
  const texRef = useRef<THREE.CanvasTexture | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const agentsRef = useRef<THREE.Group>(null);

  const symbols = useMemo(
    () => [
      { s: "</>", c: "#f97316" },
      { s: "{ }", c: "#0f172a" },
      { s: "⌘", c: "#ea580c" },
      { s: "()", c: "#0f172a" },
      { s: ";", c: "#f97316" },
      { s: "#", c: "#0f172a" },
      { s: "=>", c: "#ea580c" },
      { s: "AI", c: "#0f172a" },
    ],
    []
  );
  const symbolTextures = useMemo(
    () =>
      typeof window !== "undefined"
        ? symbols.map((x) => makeSymbolTexture(x.s, x.c))
        : [],
    [symbols]
  );

  const agentData = useMemo(
    () =>
      Array.from({ length: 4 }, (_, i) => ({
        angle: (i / 4) * Math.PI * 2,
        radius: 2.6,
        speed: 0.35 + i * 0.06,
      })),
    []
  );

  // init canvas texture
  useEffect(() => {
    const canvas = makeCodeCanvas();
    canvasRef.current = canvas;
    const tex = new THREE.CanvasTexture(canvas);
    texRef.current = tex;
    if (terminal.current) {
      (terminal.current.material as THREE.MeshBasicMaterial).map = tex;
      (terminal.current.material as THREE.MeshBasicMaterial).needsUpdate = true;
    }
    return () => {
      tex.dispose();
    };
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // redraw terminal
    if (canvasRef.current && texRef.current) {
      const ctx = canvasRef.current.getContext("2d")!;
      drawCode(ctx, 512, 640, t * 1.6, Math.sin(t * 6) > 0);
      texRef.current.needsUpdate = true;
    }

    // terminal float + slight tilt following mouse
    if (terminal.current) {
      const { x, y } = state.pointer;
      terminal.current.rotation.y = THREE.MathUtils.lerp(
        terminal.current.rotation.y,
        x * 0.25,
        0.04
      );
      terminal.current.rotation.x = THREE.MathUtils.lerp(
        terminal.current.rotation.x,
        -y * 0.15,
        0.04
      );
    }

    // agents orbit the terminal, leaving "commit" trails
    if (agentsRef.current) {
      agentData.forEach((a, i) => {
        const node = agentsRef.current!.children[i] as THREE.Group;
        if (!node) return;
        const ang = a.angle + t * a.speed;
        node.position.set(
          Math.cos(ang) * a.radius,
          Math.sin(ang * 1.4 + i) * 1.1,
          Math.sin(ang) * a.radius
        );
      });
    }

    // connection lines from agents to terminal
    if (lineGroup.current && agentsRef.current) {
      lineGroup.current.children.forEach((line, i) => {
        const geo = (line as THREE.Line).geometry as THREE.BufferGeometry;
        const pos = geo.attributes.position as THREE.BufferAttribute;
        const agent = agentsRef.current!.children[i];
        if (agent && pos) {
          pos.setXYZ(1, agent.position.x, agent.position.y, agent.position.z);
          pos.needsUpdate = true;
        }
      });
    }
  });

  return (
    <group ref={root}>
      <Float speed={1.1} rotationIntensity={0.15} floatIntensity={0.5}>
        {/* Terminal panel */}
        <mesh ref={terminal} position={[0, 0, 0]}>
          <planeGeometry args={[3.4, 4.2]} />
          <meshBasicMaterial map={texRef.current ?? undefined} toneMapped={false} />
        </mesh>
        {/* Panel frame + glow */}
        <mesh position={[0, 0, -0.03]}>
          <planeGeometry args={[3.6, 4.4]} />
          <meshBasicMaterial color="#f97316" transparent opacity={0.25} />
        </mesh>
        <mesh position={[0, 0, -0.06]}>
          <planeGeometry args={[3.9, 4.7]} />
          <meshBasicMaterial color="#f97316" transparent opacity={0.08} />
        </mesh>
      </Float>

      {/* AI agents — glowing orange nodes */}
      <group ref={agentsRef}>
        {agentData.map((_, i) => (
          <group key={i}>
            <mesh>
              <sphereGeometry args={[0.14, 20, 20]} />
              <meshBasicMaterial color="#f97316" />
            </mesh>
            {/* glow halo */}
            <mesh>
              <sphereGeometry args={[0.26, 16, 16]} />
              <meshBasicMaterial color="#f97316" transparent opacity={0.2} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Agent connection lines */}
      <group ref={lineGroup}>
        {agentData.map((_, i) => (
          <line key={i}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[new Float32Array([0, 0, 0, 0, 0, 0]), 3]}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#f97316" transparent opacity={0.35} />
          </line>
        ))}
      </group>

      {/* Orbiting code symbol sprites */}
      {symbolTextures.map((tex, i) => (
        <CodeSymbol key={i} index={i} total={symbolTextures.length} texture={tex} />
      ))}
    </group>
  );
}

function CodeSymbol({
  index,
  total,
  texture,
}: {
  index: number;
  total: number;
  texture: THREE.Texture;
}) {
  const ref = useRef<THREE.Sprite>(null);
  const radius = 3.1 + (index % 3) * 0.45;
  const speed = 0.22 + (index % 4) * 0.07;
  const offset = (index / total) * Math.PI * 2;

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const a = offset + t * speed;
    if (ref.current) {
      ref.current.position.set(
        Math.cos(a) * radius,
        Math.sin(a * 1.3 + index) * 1.4,
        Math.sin(a) * radius
      );
    }
  });

  return (
    <sprite ref={ref} scale={[0.55, 0.55, 1]}>
      <spriteMaterial map={texture} transparent opacity={0.85} />
    </sprite>
  );
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.9} />
      <AgentCodingScene />
    </Canvas>
  );
}
