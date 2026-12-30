import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import {
  createBookCoverTexture,
  createBookPageTexture,
  createChessboardTexture,
  createFlutedWallTexture,
  createGlobeTexture,
  createLeatherMatTexture,
  createPortraitTexture,
  createSketchbookTexture,
  createStripedRugTexture,
  createWalnutTexture,
  createWoodFloorTexture,
  drawTypewriterPaper,
} from "../utils/textures";
import { BOOK_PAGES, PROJECTS } from "../data/portfolio";

const BRASS = "#C9A561";
const BRASS_DARK = "#96743B";

function SteamWisps({ position }) {
  const groupRef = useRef();
  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.children.forEach((m, i) => {
      const cycle = (t * 0.55 + i * 0.33) % 1;
      m.position.y = cycle * 0.38;
      m.position.x = Math.sin(t * 1.8 + i * 2) * 0.025;
      m.scale.setScalar(0.65 + cycle * 0.85);
      m.material.opacity = (1 - cycle) * 0.24;
    });
  });

  return (
    <group ref={groupRef} position={position}>
      {[0, 1, 2].map((i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.036, 10, 10]} />
          <meshBasicMaterial color="#FFF6E5" transparent opacity={0.22} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function TrailingPlant({ position, scale = 1, droop = 0.55 }) {
  const vineOffsets = useMemo(
    () => [
      [-0.12, -0.06, 0.14],
      [0.02, -0.1, 0.16],
      [0.14, -0.05, 0.1],
      [-0.08, -0.08, -0.12],
      [0.09, -0.06, -0.1],
    ],
    []
  );
  return (
    <group position={position} scale={scale}>
      <mesh castShadow>
        <cylinderGeometry args={[0.14, 0.11, 0.22, 16]} />
        <meshStandardMaterial color="#8E563B" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.11, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.138, 0.012, 8, 24]} />
        <meshStandardMaterial color={BRASS} metalness={0.82} roughness={0.26} />
      </mesh>
      {[
        [0, 0.16, 0, 0.14],
        [-0.08, 0.15, 0.06, 0.1],
        [0.09, 0.16, -0.05, 0.11],
        [0.02, 0.2, 0.07, 0.09],
      ].map(([x, y, z, r], idx) => (
        <mesh key={idx} position={[x, y, z]} castShadow>
          <dodecahedronGeometry args={[r, 1]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#2E5434" : "#3E6B42"} roughness={0.78} />
        </mesh>
      ))}
      {vineOffsets.map(([vx, vy, vz], i) => (
        <group key={i} position={[vx, vy + 0.12, vz]}>
          {[0, 1, 2, 3].map((step) => (
            <mesh
              key={step}
              position={[
                Math.sin(step + i) * 0.03,
                -step * (droop / 3.5),
                Math.cos(step + i) * 0.025,
              ]}
              scale={[1, 0.6, 1.3]}
            >
              <dodecahedronGeometry args={[0.048 - step * 0.006, 0]} />
              <meshStandardMaterial
                color={step % 2 === 0 ? "#2A4D2F" : "#447347"}
                roughness={0.8}
              />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function ShelfBookRow({ position, count = 6, palette }) {
  return (
    <group position={position}>
      {Array.from({ length: count }).map((_, i) => {
        const w = 0.07 + (i % 3) * 0.014;
        const h = 0.34 + ((i * 7) % 5) * 0.03;
        return (
          <group key={i} position={[i * 0.094, h / 2, (i % 2) * 0.018]}>
            <mesh castShadow>
              <boxGeometry args={[w, h, 0.28]} />
              <meshStandardMaterial color={palette[i % palette.length]} roughness={0.62} />
            </mesh>
            <mesh position={[0, h * 0.28, 0.142]}>
              <planeGeometry args={[w * 0.85, 0.018]} />
              <meshStandardMaterial color={BRASS} metalness={0.85} roughness={0.28} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function VintageCamera({ position }) {
  return (
    <group position={position} rotation={[0, 0.22, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.38, 0.22, 0.18]} />
        <meshStandardMaterial color="#1C1A18" roughness={0.48} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0.125, 0]}>
        <boxGeometry args={[0.38, 0.04, 0.18]} />
        <meshStandardMaterial color={BRASS} metalness={0.86} roughness={0.25} />
      </mesh>
      <mesh position={[0.02, -0.01, 0.12]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.082, 0.09, 0.12, 20]} />
        <meshStandardMaterial color="#191817" metalness={0.65} roughness={0.28} />
      </mesh>
      <mesh position={[0.02, -0.01, 0.182]}>
        <torusGeometry args={[0.072, 0.01, 8, 24]} />
        <meshStandardMaterial color={BRASS} metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0.02, -0.01, 0.183]}>
        <circleGeometry args={[0.064, 20]} />
        <meshStandardMaterial color="#122138" roughness={0.08} metalness={0.9} />
      </mesh>
      <mesh position={[-0.12, 0.158, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.035, 14]} />
        <meshStandardMaterial color={BRASS} metalness={0.85} roughness={0.25} />
      </mesh>
    </group>
  );
}

function Hourglass({ position }) {
  return (
    <group position={position}>
      {[0.01, 0.36].map((py, idx) => (
        <mesh key={idx} position={[0, py, 0]} castShadow>
          <cylinderGeometry args={[0.088, 0.088, 0.02, 20]} />
          <meshStandardMaterial color={BRASS} metalness={0.88} roughness={0.24} />
        </mesh>
      ))}
      {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((ang, idx) => (
        <mesh key={idx} position={[Math.cos(ang) * 0.072, 0.185, Math.sin(ang) * 0.072]}>
          <cylinderGeometry args={[0.008, 0.008, 0.34, 8]} />
          <meshStandardMaterial color={BRASS} metalness={0.9} roughness={0.22} />
        </mesh>
      ))}
      <mesh position={[0, 0.27, 0]}>
        <coneGeometry args={[0.062, 0.16, 18]} />
        <meshPhysicalMaterial color="#FFFFFF" transparent opacity={0.42} roughness={0.08} clearcoat={1} />
      </mesh>
      <mesh position={[0, 0.1, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.062, 0.16, 18]} />
        <meshPhysicalMaterial color="#FFFFFF" transparent opacity={0.42} roughness={0.08} clearcoat={1} />
      </mesh>
      <mesh position={[0, 0.055, 0]}>
        <coneGeometry args={[0.048, 0.07, 16]} />
        <meshStandardMaterial color="#D8BC88" roughness={0.9} />
      </mesh>
    </group>
  );
}

function ChessPiece({ x, z, isLight, kind }) {
  const col = isLight ? "#EFE3C6" : "#1F1915";
  const h = kind === "king" ? 0.24 : kind === "queen" ? 0.21 : kind === "rook" ? 0.16 : 0.12;
  return (
    <group position={[x, 0, z]}>
      <mesh castShadow position={[0, h / 2, 0]}>
        <cylinderGeometry args={[0.024, 0.046, h, 16]} />
        <meshStandardMaterial color={col} roughness={0.28} metalness={0.22} />
      </mesh>
      <mesh castShadow position={[0, h + 0.022, 0]}>
        <sphereGeometry args={[kind === "king" || kind === "queen" ? 0.032 : 0.026, 14, 14]} />
        <meshStandardMaterial color={col} roughness={0.24} metalness={0.26} />
      </mesh>
    </group>
  );
}

export default function StudioRoom({
  onSelectProject,
  onHoverProject,
  bookOpen,
  onToggleBook,
  bookPageIndex,
  typeText,
  lastKeyTick,
  reducedMotion,
}) {
  const [hoveredSlot, setHoveredSlot] = useState(null);
  const coverHingeRef = useRef();
  const globeRef = useRef();
  const lanternsRef = useRef();
  const keyRowsRef = useRef();
  const artifactRefs = useRef([]);

  const textures = useMemo(
    () => ({
      floor: createWoodFloorTexture(),
      walnut: createWalnutTexture(false),
      walnutDark: createWalnutTexture(true),
      flutedWall: createFlutedWallTexture(),
      rug: createStripedRugTexture(),
      portrait: createPortraitTexture(),
      globe: createGlobeTexture(),
      chess: createChessboardTexture(),
      leatherMat: createLeatherMatTexture(),
      sketchbook: createSketchbookTexture(),
      bookCover: createBookCoverTexture(),
      pages: BOOK_PAGES.map((p) => createBookPageTexture(p)),
    }),
    []
  );

  const { paperCanvas, paperTex } = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    drawTypewriterPaper(canvas, "");
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return { paperCanvas: canvas, paperTex: tex };
  }, []);

  useEffect(() => {
    drawTypewriterPaper(paperCanvas, typeText);
    paperTex.needsUpdate = true;
  }, [typeText, paperCanvas, paperTex]);

  useEffect(() => {
    return () => {
      Object.values(textures).forEach((v) => {
        if (Array.isArray(v)) v.forEach((p) => p.dispose());
        else v?.dispose?.();
      });
      paperTex.dispose();
    };
  }, [textures, paperTex]);

  const chessPieces = useMemo(() => {
    const list = [];
    const back = ["rook", "queen", "king", "rook", "pawn", "pawn"];
    for (let i = 0; i < 6; i++) {
      list.push({ x: -0.35 + i * 0.14, z: -0.34, isLight: true, kind: back[i] });
      list.push({ x: -0.35 + i * 0.14, z: 0.34, isLight: false, kind: back[5 - i] });
    }
    list.push({ x: -0.07, z: -0.1, isLight: true, kind: "pawn" });
    list.push({ x: 0.07, z: 0.1, isLight: false, kind: "pawn" });
    return list;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (coverHingeRef.current) {
      const targetAngle = bookOpen ? Math.PI * 0.92 : 0;
      coverHingeRef.current.rotation.z = THREE.MathUtils.lerp(
        coverHingeRef.current.rotation.z,
        targetAngle,
        0.09
      );
    }

    if (globeRef.current && !reducedMotion) {
      globeRef.current.rotation.y += delta * 0.28;
    }

    if (lanternsRef.current && !reducedMotion) {
      lanternsRef.current.rotation.z = Math.sin(t * 0.75) * 0.025;
    }

    artifactRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const isHov = hoveredSlot === idx;
      if (!reducedMotion) mesh.rotation.y += isHov ? delta * 1.6 : delta * 0.3;
      const targetScale = isHov ? 1.15 : 1.0;
      mesh.scale.setScalar(THREE.MathUtils.lerp(mesh.scale.x, targetScale, 0.12));
    });

    if (keyRowsRef.current) {
      const elapsed = (Date.now() - lastKeyTick) / 1000;
      const press = elapsed < 0.1 ? Math.sin((elapsed / 0.1) * Math.PI) * -0.024 : 0;
      keyRowsRef.current.position.y = 0.155 + press;
    }
  });

  const activePageTex = textures.pages[bookPageIndex % textures.pages.length];

  return (
    <group position={[0, 0, 0]}>
      {/* Rich Warm Architectural Lighting Rig (tuned for Three.js r169 physical decay) */}
      <hemisphereLight args={["#FFEED2", "#472C1A", 0.92]} />
      <directionalLight
        position={[6.2, 5.4, 2.8]}
        intensity={2.65}
        color="#FFE0AC"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={8}
        shadow-camera-bottom={-6}
        shadow-camera-near={0.5}
        shadow-camera-far={24}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />
      {/* Brass Desk Lamp Warm Pool */}
      <pointLight position={[1.95, 2.08, -1.78]} intensity={6.5} color="#FFD08A" distance={7} decay={2} />
      {/* Portrait Museum Picture Light */}
      <pointLight position={[0.5, 4.1, -4.65]} intensity={5.2} color="#FFDFAA" distance={5.5} decay={2} />
      {/* Warm Front Fill so Walnut Grain & Leather Read Clearly */}
      <pointLight position={[-2.8, 3.3, 4.2]} intensity={9.0} color="#F2D7B3" distance={16} decay={2} />

      {/* Herringbone Walnut Parquet Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14.5, 12.5]} />
        <meshStandardMaterial map={textures.floor} roughness={0.34} metalness={0.06} />
      </mesh>

      {/* Vintage Persian Medallion Rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.1, 0.015, 0.75]} receiveShadow>
        <planeGeometry args={[7.4, 5.2]} />
        <meshStandardMaterial map={textures.rug} roughness={0.92} />
      </mesh>

      {/* Fluted Dark Walnut Back Wall + Baseboard + Brass Inlays */}
      <mesh position={[0, 2.85, -5.4]} receiveShadow>
        <boxGeometry args={[14.5, 5.8, 0.2]} />
        <meshStandardMaterial map={textures.flutedWall} roughness={0.58} />
      </mesh>
      {/* Flat walnut gallery panel behind the portrait */}
      <mesh position={[0.5, 2.85, -5.27]} receiveShadow>
        <boxGeometry args={[3.2, 5.4, 0.06]} />
        <meshStandardMaterial map={textures.walnutDark} roughness={0.46} />
      </mesh>
      {/* Vertical brushed-brass inlay strips */}
      {[-1.12, 2.12, 4.2].map((bx, i) => (
        <mesh key={i} position={[bx, 2.85, -5.23]}>
          <boxGeometry args={[0.045, 5.6, 0.04]} />
          <meshStandardMaterial color={BRASS} metalness={0.88} roughness={0.24} />
        </mesh>
      ))}
      <mesh position={[0, 0.14, -5.25]}>
        <boxGeometry args={[14.5, 0.28, 0.1]} />
        <meshStandardMaterial map={textures.walnutDark} roughness={0.48} />
      </mesh>

      {/* Left Wall: Walnut Paneling with Horizontal Brass Reveal */}
      <mesh position={[-6.8, 2.85, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[12.5, 5.8, 0.2]} />
        <meshStandardMaterial map={textures.walnutDark} roughness={0.52} />
      </mesh>
      <mesh position={[-6.66, 2.15, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[12.5, 0.035, 0.03]} />
        <meshStandardMaterial color={BRASS} metalness={0.86} roughness={0.26} />
      </mesh>

      {/* Right Wall: Fluted Paneling + Tall Black-Steel Sunlit Window + Sheer Drapes */}
      <mesh position={[6.8, 2.85, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <boxGeometry args={[12.5, 5.8, 0.2]} />
        <meshStandardMaterial map={textures.flutedWall} roughness={0.58} />
      </mesh>
      <group position={[6.62, 2.7, -0.55]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh>
          <planeGeometry args={[4.2, 4.4]} />
          <meshBasicMaterial color="#FFF3D6" />
        </mesh>
        {[-1.4, 0, 1.4].map((mx, i) => (
          <mesh key={`v-${i}`} position={[mx, 0, 0.04]}>
            <boxGeometry args={[0.08, 4.48, 0.1]} />
            <meshStandardMaterial color="#18181A" roughness={0.45} metalness={0.65} />
          </mesh>
        ))}
        {[-1.45, 0, 1.45].map((my, i) => (
          <mesh key={`h-${i}`} position={[0, my, 0.04]}>
            <boxGeometry args={[4.28, 0.08, 0.1]} />
            <meshStandardMaterial color="#18181A" roughness={0.45} metalness={0.65} />
          </mesh>
        ))}
        <mesh position={[-1.92, 0, 0.14]} castShadow>
          <boxGeometry args={[0.65, 4.6, 0.08]} />
          <meshStandardMaterial color="#E6D9C2" roughness={0.92} transparent opacity={0.86} />
        </mesh>
      </group>
      <mesh position={[3.9, 1.9, -0.2]} rotation={[0, 0, -0.62]}>
        <planeGeometry args={[3.4, 6.2]} />
        <meshBasicMaterial color="#FFE7B3" transparent opacity={0.075} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>

      {/* Ornate Gilded Framed "K" Portrait + Brass Picture Light */}
      <group position={[0.5, 3.05, -5.2]}>
        <mesh castShadow>
          <boxGeometry args={[1.66, 2.08, 0.1]} />
          <meshStandardMaterial color={BRASS} metalness={0.88} roughness={0.26} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <boxGeometry args={[1.48, 1.9, 0.07]} />
          <meshStandardMaterial color="#1D1610" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.072]}>
          <planeGeometry args={[1.38, 1.8]} />
          <meshBasicMaterial map={textures.portrait} />
        </mesh>
        {/* Museum brass picture light bar + bracket */}
        <mesh position={[0, 1.15, 0.22]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.025, 0.025, 0.72, 14]} />
          <meshStandardMaterial color={BRASS} metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 1.12, 0.22]} rotation={[0.4, 0, 0]}>
          <planeGeometry args={[0.64, 0.04]} />
          <meshBasicMaterial color="#FFF0C8" side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Hanging Woven Ivory Lanterns & Suspended Plant */}
      <group ref={lanternsRef} position={[3.35, 3.75, -4.1]}>
        <mesh position={[-0.75, 1.1, -0.1]}>
          <cylinderGeometry args={[0.008, 0.008, 1.5, 6]} />
          <meshStandardMaterial color={BRASS_DARK} />
        </mesh>
        <TrailingPlant position={[-0.75, 0.22, -0.1]} scale={1.1} droop={0.8} />

        <group position={[0.52, 0.72, -0.25]}>
          <mesh position={[0, 0.85, 0]}>
            <cylinderGeometry args={[0.006, 0.006, 1.4, 6]} />
            <meshStandardMaterial color={BRASS} />
          </mesh>
          <mesh scale={[1.15, 0.78, 1.15]}>
            <sphereGeometry args={[0.44, 16, 14]} />
            <meshStandardMaterial
              color="#FFF0D2"
              emissive="#FFBE6B"
              emissiveIntensity={0.68}
              roughness={0.85}
            />
          </mesh>
          <mesh position={[0, -0.35, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 0.04, 14]} />
            <meshStandardMaterial color={BRASS} metalness={0.86} roughness={0.26} />
          </mesh>
        </group>

        <group position={[-0.08, 0.02, 0.15]}>
          <mesh position={[0, 1.0, 0]}>
            <cylinderGeometry args={[0.006, 0.006, 1.7, 6]} />
            <meshStandardMaterial color={BRASS} />
          </mesh>
          <mesh scale={[0.85, 1.12, 0.85]}>
            <sphereGeometry args={[0.32, 16, 14]} />
            <meshStandardMaterial
              color="#FFF5E0"
              emissive="#FFD08A"
              emissiveIntensity={0.8}
              roughness={0.85}
            />
          </mesh>
          <mesh position={[0, -0.37, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.04, 14]} />
            <meshStandardMaterial color={BRASS} metalness={0.86} roughness={0.26} />
          </mesh>
        </group>
      </group>

      {/* ================= HOLLOW BACKLIT WALNUT LOOT / PROJECTS BOOKCASE ================= */}
      <group position={[-3.85, 0, -4.45]} rotation={[0, 0.28, 0]}>
        {/* Back panel */}
        <mesh position={[0, 2.02, -0.3]} castShadow receiveShadow>
          <boxGeometry args={[3.04, 4.04, 0.12]} />
          <meshStandardMaterial color="#1E130B" roughness={0.72} />
        </mesh>
        {/* Left & Right side walls */}
        {[-1.46, 1.46].map((sx, i) => (
          <mesh key={i} position={[sx, 2.02, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.12, 4.04, 0.72]} />
            <meshStandardMaterial map={textures.walnutDark} roughness={0.46} />
          </mesh>
        ))}
        {/* Top crown & bottom plinth */}
        <mesh position={[0, 3.98, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.1, 0.16, 0.76]} />
          <meshStandardMaterial map={textures.walnutDark} roughness={0.44} />
        </mesh>
        <mesh position={[0, 3.89, 0.28]}>
          <boxGeometry args={[2.76, 0.016, 0.025]} />
          <meshBasicMaterial color="#FFE1A6" />
        </mesh>
        <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.08, 0.16, 0.74]} />
          <meshStandardMaterial map={textures.walnutDark} roughness={0.46} />
        </mesh>

        {/* Horizontal shelf boards + recessed warm LED strips */}
        {[1.12, 2.16, 3.16].map((sy, i) => (
          <group key={i}>
            <mesh position={[0, sy, 0.03]} castShadow receiveShadow>
              <boxGeometry args={[2.82, 0.08, 0.66]} />
              <meshStandardMaterial map={textures.walnut} roughness={0.42} />
            </mesh>
            <mesh position={[0, sy - 0.048, 0.28]}>
              <boxGeometry args={[2.72, 0.016, 0.025]} />
              <meshBasicMaterial color="#FFE1A6" />
            </mesh>
          </group>
        ))}

        {/* Curated Books, Camera & Trailing Greenery seated flush on shelves */}
        <ShelfBookRow
          position={[-1.24, 3.2, 0.05]}
          count={7}
          palette={["#5E2323", "#233447", "#3C4B3B", "#6B4F32", "#473127", "#7D6137"]}
        />
        <TrailingPlant position={[1.05, 3.31, 0.16]} scale={0.95} droop={0.68} />
        <ShelfBookRow
          position={[-1.24, 1.16, 0.05]}
          count={5}
          palette={["#6B3A2C", "#1F3042", "#49563D", "#7A5B32", "#3E2920"]}
        />
        <VintageCamera position={[0.0, 2.31, 0.12]} />
        <ShelfBookRow
          position={[-1.24, 0.16, 0.05]}
          count={8}
          palette={["#4C2E21", "#2B3A4C", "#5C2626", "#3E4A37", "#6B5436", "#35261F"]}
        />

        {/* 4 Clickable Interactive 3D Project Artifacts */}
        {PROJECTS.map((proj, idx) => {
          const sx = idx % 2 === 0 ? -0.72 : 0.72;
          const shelfTop = idx < 2 ? 2.2 : 1.16;
          const sy = shelfTop + 0.37;
          const sz = 0.18;
          const isHov = hoveredSlot === idx;
          return (
            <group
              key={proj.id}
              position={[sx, sy, sz]}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredSlot(idx);
                onHoverProject?.(proj);
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                setHoveredSlot(null);
                document.body.style.cursor = "";
              }}
              onClick={(e) => {
                e.stopPropagation();
                onSelectProject?.(proj);
              }}
            >
              <mesh ref={(el) => (artifactRefs.current[idx] = el)} castShadow>
                {idx === 0 && <boxGeometry args={[0.42, 0.42, 0.24]} />}
                {idx === 1 && <octahedronGeometry args={[0.29, 0]} />}
                {idx === 2 && <torusKnotGeometry args={[0.19, 0.055, 64, 14]} />}
                {idx === 3 && <dodecahedronGeometry args={[0.28, 0]} />}
                {idx === 1 ? (
                  <meshPhysicalMaterial
                    color="#7DC4FF"
                    emissive={proj.accent}
                    emissiveIntensity={isHov ? 1.15 : 0.55}
                    roughness={0.08}
                    metalness={0.18}
                    clearcoat={1}
                    transparent
                    opacity={0.88}
                  />
                ) : (
                  <meshStandardMaterial
                    color={idx === 2 ? "#D9B467" : proj.accent}
                    emissive={idx === 2 ? "#704E18" : proj.accent}
                    emissiveIntensity={isHov ? 0.92 : 0.24}
                    roughness={0.2}
                    metalness={0.88}
                  />
                )}
              </mesh>
              <mesh position={[0, -0.34, 0]}>
                <cylinderGeometry args={[0.26, 0.3, 0.06, 24]} />
                <meshStandardMaterial color={BRASS} metalness={0.88} roughness={0.24} />
              </mesh>
            </group>
          );
        })}

        {/* Warm interior shelf accent glow */}
        <pointLight position={[0, 3.65, 0.45]} intensity={5.2} color="#FFD79A" distance={4.8} decay={2} />
        <pointLight position={[0, 2.0, 0.45]} intensity={4.8} color="#FFD18C" distance={4.4} decay={2} />
      </group>

      {/* ================= WATERFALL WALNUT STUDIO DESK ================= */}
      <group position={[0, 0, -1.6]}>
        {/* Desktop Slab */}
        <mesh position={[0, 1.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.12, 0.14, 2.08]} />
          <meshStandardMaterial map={textures.walnut} roughness={0.3} metalness={0.06} />
        </mesh>
        {/* Rounded waterfall corner bends */}
        {[-2.56, 2.56].map((cx, i) => (
          <mesh
            key={`bend-${i}`}
            position={[cx, 1.13, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            castShadow
            receiveShadow
          >
            <cylinderGeometry args={[0.14, 0.14, 2.08, 24]} />
            <meshStandardMaterial map={textures.walnut} roughness={0.3} metalness={0.06} />
          </mesh>
        ))}
        {/* Brushed Brass Edge Trim */}
        <mesh position={[0, 1.155, 1.045]}>
          <boxGeometry args={[5.26, 0.024, 0.02]} />
          <meshStandardMaterial color={BRASS} metalness={0.9} roughness={0.22} />
        </mesh>
        {/* Waterfall Side Panels */}
        {[-2.63, 2.63].map((lx, i) => (
          <group key={i}>
            <mesh position={[lx, 0.565, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.14, 1.13, 2.08]} />
              <meshStandardMaterial map={textures.walnut} roughness={0.32} metalness={0.06} />
            </mesh>
            <mesh position={[lx + (i === 0 ? -0.072 : 0.072), 0.565, 0]}>
              <boxGeometry args={[0.015, 1.14, 2.1]} />
              <meshStandardMaterial color={BRASS_DARK} metalness={0.85} roughness={0.28} />
            </mesh>
          </group>
        ))}

        {/* Stitched Black Leather Desk Mat (cleanly separated from typewriter) */}
        <mesh position={[0.12, 1.276, 0.14]} receiveShadow>
          <boxGeometry args={[2.28, 0.012, 1.36]} />
          <meshStandardMaterial map={textures.leatherMat} roughness={0.78} />
        </mesh>

        {/* Brass Valet Tray + Fountain Pen */}
        <group position={[-0.76, 1.292, 0.12]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.3, 0.022, 0.56]} />
            <meshStandardMaterial color={BRASS} metalness={0.88} roughness={0.24} />
          </mesh>
          <mesh position={[0, 0.015, 0]}>
            <boxGeometry args={[0.25, 0.012, 0.5]} />
            <meshStandardMaterial color="#181512" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.032, 0]} rotation={[Math.PI / 2, 0, 0.12]} castShadow>
            <cylinderGeometry args={[0.014, 0.01, 0.36, 12]} />
            <meshStandardMaterial color="#141312" metalness={0.5} roughness={0.25} />
          </mesh>
          <mesh position={[0.02, 0.032, 0.18]} rotation={[Math.PI / 2, 0, 0.12]}>
            <coneGeometry args={[0.012, 0.045, 10]} />
            <meshStandardMaterial color={BRASS} metalness={0.92} roughness={0.18} />
          </mesh>
        </group>

        {/* Architectural Brass Task Lamp */}
        <group position={[2.22, 1.27, -0.44]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.18, 0.22, 0.05, 24]} />
            <meshStandardMaterial color={BRASS} metalness={0.9} roughness={0.22} />
          </mesh>
          <mesh position={[0.04, 0.52, -0.02]} rotation={[0, 0, 0.1]} castShadow>
            <cylinderGeometry args={[0.02, 0.024, 1.05, 12]} />
            <meshStandardMaterial color={BRASS} metalness={0.9} roughness={0.22} />
          </mesh>
          <mesh position={[-0.18, 0.96, 0.08]} rotation={[0, 0, 0.48]} castShadow>
            <coneGeometry args={[0.24, 0.28, 28, 1, false]} />
            <meshStandardMaterial color={BRASS} metalness={0.9} roughness={0.22} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[-0.24, 0.88, 0.1]}>
            <sphereGeometry args={[0.068, 12, 12]} />
            <meshBasicMaterial color="#FFF1CC" />
          </mesh>
        </group>

        {/* Antique Brass-and-Blue World Globe */}
        <group position={[1.56, 1.27, -0.28]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.17, 0.21, 0.055, 24]} />
            <meshStandardMaterial color="#4A2E1B" roughness={0.42} />
          </mesh>
          <mesh position={[0, 0.16, 0]}>
            <cylinderGeometry args={[0.022, 0.028, 0.28, 12]} />
            <meshStandardMaterial color={BRASS} metalness={0.88} roughness={0.22} />
          </mesh>
          <group ref={globeRef} position={[0, 0.45, 0]} rotation={[0, 0, 0.28]}>
            <mesh castShadow>
              <sphereGeometry args={[0.27, 32, 32]} />
              <meshStandardMaterial map={textures.globe} roughness={0.34} metalness={0.18} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.31, 0.014, 12, 48]} />
              <meshStandardMaterial color={BRASS} metalness={0.92} roughness={0.18} />
            </mesh>
          </group>
        </group>

        {/* Brass Hourglass */}
        <Hourglass position={[0.82, 1.28, -0.26]} />

        {/* Cream & Gold Coffee Cup + Saucer */}
        <group position={[0.96, 1.288, 0.44]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.15, 0.12, 0.022, 24]} />
            <meshStandardMaterial color="#EFE6D3" roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.095, 0]} castShadow>
            <cylinderGeometry args={[0.088, 0.072, 0.16, 20]} />
            <meshStandardMaterial color="#F2E9D6" roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.172, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.086, 0.006, 8, 24]} />
            <meshStandardMaterial color={BRASS} metalness={0.88} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.162, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.076, 18]} />
            <meshStandardMaterial color="#3B2214" roughness={0.2} />
          </mesh>
          <SteamWisps position={[0, 0.2, 0]} />
        </group>

        {/* Open Architectural Sketchbook */}
        <group position={[1.92, 1.285, 0.42]} rotation={[0, -0.32, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.8, 0.026, 0.56]} />
            <meshStandardMaterial color="#2C2119" roughness={0.62} />
          </mesh>
          <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.76, 0.52]} />
            <meshStandardMaterial map={textures.sketchbook} roughness={0.88} />
          </mesh>
        </group>

        {/* Crystal Glass Pyramid Paperweight */}
        <mesh position={[2.44, 1.38, 0.54]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[0.12, 0.22, 4]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            transparent
            opacity={0.55}
            roughness={0.06}
            metalness={0.1}
            clearcoat={1}
          />
        </mesh>

        {/* ================= OPENABLE 3D HARDCOVER BOOK ("JOURNEY & SKILLS") ================= */}
        <group
          position={[0.08, 1.29, 0.12]}
          rotation={[0, -0.06, 0]}
          onPointerOver={() => {
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "";
          }}
          onClick={(e) => {
            e.stopPropagation();
            onToggleBook?.();
          }}
        >
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.9, 0.04, 1.14]} />
            <meshStandardMaterial color="#581418" roughness={0.55} />
          </mesh>
          <mesh position={[0.01, 0.055, 0]} receiveShadow>
            <boxGeometry args={[0.84, 0.07, 1.07]} />
            <meshStandardMaterial key={`page-${bookPageIndex}`} map={activePageTex} roughness={0.84} />
          </mesh>
          <mesh position={[-0.18, 0.032, 0.58]} rotation={[0.12, 0, 0]}>
            <boxGeometry args={[0.036, 0.006, 0.22]} />
            <meshStandardMaterial color="#8F2227" roughness={0.7} />
          </mesh>
          <group ref={coverHingeRef} position={[-0.43, 0.098, 0]}>
            <mesh position={[0.43, 0, 0]} castShadow>
              <boxGeometry args={[0.9, 0.036, 1.14]} />
              <meshStandardMaterial map={textures.bookCover} roughness={0.44} />
            </mesh>
            <mesh position={[0.43, -0.022, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.82, 1.06]} />
              <meshStandardMaterial color="#F7EEDB" roughness={0.9} side={THREE.DoubleSide} />
            </mesh>
          </group>
        </group>

        {/* ================= OXBLOOD & BRASS VINTAGE TYPEWRITER ================= */}
        <group position={[-1.68, 1.27, 0.12]} rotation={[0, 0.24, 0]}>
          <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.94, 0.16, 0.7]} />
            <meshPhysicalMaterial
              color="#581216"
              roughness={0.26}
              metalness={0.32}
              clearcoat={0.85}
              clearcoatRoughness={0.2}
            />
          </mesh>
          <mesh position={[0, 0.23, -0.14]} castShadow>
            <boxGeometry args={[0.92, 0.2, 0.34]} />
            <meshPhysicalMaterial
              color="#470D11"
              roughness={0.24}
              metalness={0.35}
              clearcoat={0.85}
            />
          </mesh>
          <mesh position={[0, 0.17, 0.355]}>
            <boxGeometry args={[0.94, 0.022, 0.015]} />
            <meshStandardMaterial color={BRASS} metalness={0.9} roughness={0.22} />
          </mesh>
          <mesh position={[0, 0.35, -0.12]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.068, 0.068, 1.0, 24]} />
            <meshStandardMaterial color="#181615" roughness={0.42} metalness={0.55} />
          </mesh>
          {[-0.53, 0.53].map((kx, i) => (
            <mesh key={i} position={[kx, 0.35, -0.12]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.048, 0.048, 0.06, 16]} />
              <meshStandardMaterial color={BRASS} metalness={0.9} roughness={0.2} />
            </mesh>
          ))}

          <group ref={keyRowsRef} position={[0, 0.155, 0.18]}>
            {[0, 1, 2].map((row) =>
              [-0.32, -0.21, -0.1, 0.01, 0.12, 0.23, 0.34].map((kx, colIdx) => (
                <group
                  key={`${row}-${colIdx}`}
                  position={[kx, 0.04 - row * 0.026, -row * 0.095 + 0.12]}
                >
                  <mesh>
                    <cylinderGeometry args={[0.032, 0.035, 0.022, 16]} />
                    <meshStandardMaterial color={BRASS} metalness={0.86} roughness={0.26} />
                  </mesh>
                  <mesh position={[0, 0.012, 0]}>
                    <cylinderGeometry args={[0.025, 0.025, 0.008, 16]} />
                    <meshStandardMaterial color="#F2E7CF" roughness={0.35} />
                  </mesh>
                </group>
              ))
            )}
          </group>

          <mesh position={[0, 0.64, -0.22]} rotation={[-0.22, 0, 0]} castShadow>
            <planeGeometry args={[0.66, 0.66]} />
            <meshBasicMaterial map={paperTex} side={THREE.DoubleSide} />
          </mesh>
        </group>
      </group>

      {/* ================= COZY LOUNGE: LEATHER CHAIRS & WALNUT CHESS TABLE ================= */}
      <group position={[1.55, 0, 2.2]}>
        <mesh position={[0, 0.62, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.68, 0.085, 1.18]} />
          <meshStandardMaterial map={textures.walnut} roughness={0.36} />
        </mesh>
        {[
          [-0.74, 0.3, -0.48],
          [0.74, 0.3, -0.48],
          [-0.74, 0.3, 0.48],
          [0.74, 0.3, 0.48],
        ].map((p, i) => (
          <mesh key={i} position={p} castShadow>
            <cylinderGeometry args={[0.04, 0.028, 0.6, 14]} />
            <meshStandardMaterial color={BRASS_DARK} metalness={0.78} roughness={0.32} />
          </mesh>
        ))}

        <mesh position={[0, 0.68, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.92, 0.04, 0.92]} />
          <meshStandardMaterial map={textures.chess} roughness={0.32} />
        </mesh>
        <group position={[0, 0.7, 0]}>
          {chessPieces.map((cp, i) => (
            <ChessPiece key={i} {...cp} />
          ))}
        </group>

        <group position={[-0.62, 0.72, 0.25]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.07, 0.058, 0.12, 16]} />
            <meshStandardMaterial color="#F2E9D6" roughness={0.3} />
          </mesh>
          <SteamWisps position={[0, 0.09, 0]} />
        </group>
        <group position={[0.62, 0.72, -0.2]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.07, 0.058, 0.12, 16]} />
            <meshStandardMaterial color="#581418" roughness={0.35} />
          </mesh>
          <SteamWisps position={[0, 0.09, 0]} />
        </group>
      </group>

      {/* Two Walnut-Shell & Cognac-Leather Lounge Chairs */}
      {[
        { pos: [-0.45, 0, 2.2], rotY: Math.PI / 2 - 0.22 },
        { pos: [3.55, 0, 2.2], rotY: -Math.PI / 2 + 0.22 },
      ].map((chair, i) => (
        <group key={i} position={chair.pos} rotation={[0, chair.rotY, 0]}>
          <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.1, 0.08, 0.98]} />
            <meshStandardMaterial map={textures.walnutDark} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.54, 0.02]} castShadow receiveShadow>
            <boxGeometry args={[1.02, 0.16, 0.9]} />
            <meshStandardMaterial color="#8A4B25" roughness={0.58} />
          </mesh>
          <mesh position={[0, 0.98, -0.44]} rotation={[-0.18, 0, 0]} castShadow>
            <boxGeometry args={[1.1, 0.86, 0.08]} />
            <meshStandardMaterial map={textures.walnutDark} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.98, -0.36]} rotation={[-0.18, 0, 0]} castShadow>
            <boxGeometry args={[1.0, 0.78, 0.14]} />
            <meshStandardMaterial color="#915129" roughness={0.56} />
          </mesh>
          {[
            [-0.44, 0.22, -0.38],
            [0.44, 0.22, -0.38],
            [-0.44, 0.22, 0.38],
            [0.44, 0.22, 0.38],
          ].map((lp, j) => (
            <mesh key={j} position={lp} castShadow>
              <cylinderGeometry args={[0.028, 0.02, 0.44, 12]} />
              <meshStandardMaterial color={BRASS_DARK} metalness={0.8} roughness={0.32} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}
