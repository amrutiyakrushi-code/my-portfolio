import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import SpaceChapters from "./SpaceChapters";
import CityChapter from "./CityChapter";
import StudioRoom from "./StudioRoom";

const KEYFRAMES = [
  { p: 0.00, pos: [0.0, 42.3, 9.8],    look: [0.0, 42.0, 0.0],     bg: "#030712", fogNear: 18, fogFar: 58 },
  { p: 0.14, pos: [0.0, 42.0, 7.6],    look: [0.0, 42.0, 0.0],     bg: "#050A1B", fogNear: 12, fogFar: 46 },
  { p: 0.25, pos: [-2.6, 43.2, 6.6],   look: [0.0, 41.8, 0.0],     bg: "#061029", fogNear: 14, fogFar: 50 },
  { p: 0.37, pos: [0.8, 20.6, 12.2],   look: [0.0, 17.5, -2.5],    bg: "#07142F", fogNear: 8,  fogFar: 34 },
  { p: 0.46, pos: [0.0, 11.4, 5.2],    look: [0.0, 9.6, -4.0],     bg: "#E07A18", fogNear: 3,  fogFar: 20 },
  { p: 0.56, pos: [-0.2, 3.05, 5.15],  look: [0.0, 1.55, -2.2],    bg: "#2B1E15", fogNear: 15, fogFar: 46 },
  { p: 0.67, pos: [-2.63, 2.35, -0.22], look: [-3.85, 2.05, -4.45], bg: "#241810", fogNear: 14, fogFar: 44 },
  { p: 0.78, pos: [0.12, 3.05, 0.65],  look: [0.06, 1.28, -1.48],  bg: "#241810", fogNear: 14, fogFar: 44 },
  { p: 0.89, pos: [-1.12, 2.28, 0.52], look: [-1.65, 1.68, -1.55], bg: "#21160F", fogNear: 14, fogFar: 44 },
  { p: 1.00, pos: [0.35, 2.28, 4.95],  look: [1.55, 0.74, 2.2],    bg: "#291C13", fogNear: 15, fogFar: 46 },
];

function sampleKeyframes(p) {
  const clamped = Math.max(0, Math.min(1, p));
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    const a = KEYFRAMES[i];
    const b = KEYFRAMES[i + 1];
    if (clamped >= a.p && clamped <= b.p) {
      const raw = (clamped - a.p) / (b.p - a.p);
      const t = raw * raw * (3 - 2 * raw);
      return { a, b, t };
    }
  }
  const last = KEYFRAMES[KEYFRAMES.length - 1];
  return { a: last, b: last, t: 0 };
}

function DirectorRig({ progressRef, pointerRef, reducedMotion }) {
  const { camera, scene } = useThree();
  const smoothP = useRef(progressRef.current || 0);
  const lookTarget = useMemo(() => new THREE.Vector3(0, 42, 0), []);
  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const targetLook = useMemo(() => new THREE.Vector3(), []);
  const colA = useMemo(() => new THREE.Color(), []);
  const colB = useMemo(() => new THREE.Color(), []);

  useEffect(() => {
    scene.background = new THREE.Color("#030712");
    scene.fog = new THREE.Fog("#030712", 18, 58);
  }, [scene]);

  useFrame(() => {
    smoothP.current = THREE.MathUtils.lerp(smoothP.current, progressRef.current, 0.085);
    const { a, b, t } = sampleKeyframes(smoothP.current);

    const px = reducedMotion ? 0 : pointerRef.current.x * 0.22;
    const py = reducedMotion ? 0 : pointerRef.current.y * 0.12;

    targetPos.set(
      THREE.MathUtils.lerp(a.pos[0], b.pos[0], t) + px,
      THREE.MathUtils.lerp(a.pos[1], b.pos[1], t) + py,
      THREE.MathUtils.lerp(a.pos[2], b.pos[2], t)
    );
    targetLook.set(
      THREE.MathUtils.lerp(a.look[0], b.look[0], t),
      THREE.MathUtils.lerp(a.look[1], b.look[1], t),
      THREE.MathUtils.lerp(a.look[2], b.look[2], t)
    );

    camera.position.lerp(targetPos, 0.12);
    lookTarget.lerp(targetLook, 0.12);
    camera.lookAt(lookTarget);

    colA.set(a.bg);
    colB.set(b.bg);
    colA.lerp(colB, t);
    if (scene.background?.isColor) scene.background.copy(colA);
    if (scene.fog) {
      scene.fog.color.copy(colA);
      scene.fog.near = THREE.MathUtils.lerp(a.fogNear, b.fogNear, t);
      scene.fog.far = THREE.MathUtils.lerp(a.fogFar, b.fogFar, t);
    }
  });

  return null;
}

class CanvasErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || "3D rendering error" };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="webgl-fallback">
          <div>
            <span className="mono gold" style={{ display: "block", marginBottom: 8 }}>
              3D VIEWPORT FALLBACK
            </span>
            <p style={{ opacity: 0.85, maxWidth: 420 }}>
              WebGL hit a temporary issue ({this.state.message}). All chapters and cards below remain fully usable.
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function World3D(props) {
  const [webglOk, setWebglOk] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const canvasElRef = useRef(null);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    try {
      const c = document.createElement("canvas");
      if (!window.WebGLRenderingContext || (!c.getContext("webgl") && !c.getContext("webgl2"))) {
        setWebglOk(false);
      }
    } catch {
      setWebglOk(false);
    }

    const onMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (!webglOk) {
    return (
      <div className="webgl-fallback">
        <span className="mono">WebGL unavailable — explore the chapters and cards below.</span>
      </div>
    );
  }

  return (
    <CanvasErrorBoundary>
      <div style={{ width: "100%", height: "100%", position: "relative" }}>
        {contextLost && (
          <div className="webgl-fallback" style={{ position: "absolute", inset: 0, zIndex: 5 }}>
            <span className="mono gold">Restoring 3D WebGL context...</span>
          </div>
        )}
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [0, 42.3, 9.8], fov: 46, near: 0.1, far: 120 }}
          gl={{
            antialias: true,
            powerPreference: "default",
            preserveDrawingBuffer: false,
            failIfMajorPerformanceCaveat: false,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.06,
          }}
          style={{ width: "100%", height: "100%", display: "block" }}
          onCreated={({ gl }) => {
            const el = gl.domElement;
            if (canvasElRef.current === el) return;
            canvasElRef.current = el;
            el.addEventListener(
              "webglcontextlost",
              (e) => {
                e.preventDefault();
                setContextLost(true);
              },
              false
            );
            el.addEventListener(
              "webglcontextrestored",
              () => {
                setContextLost(false);
              },
              false
            );
          }}
        >
          <DirectorRig
            progressRef={props.progressRef}
            pointerRef={pointerRef}
            reducedMotion={reducedMotion}
          />
          <SpaceChapters
            progressRef={props.progressRef}
            pointerRef={pointerRef}
            reducedMotion={reducedMotion}
          />
          <CityChapter reducedMotion={reducedMotion} />
          <StudioRoom
            onSelectProject={props.onSelectProject}
            onHoverProject={props.onHoverProject}
            bookOpen={props.bookOpen}
            onToggleBook={props.onToggleBook}
            bookPageIndex={props.bookPageIndex}
            typeText={props.typeText}
            lastKeyTick={props.lastKeyTick}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
