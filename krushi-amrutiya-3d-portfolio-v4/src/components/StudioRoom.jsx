import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import {
  createBookCoverTexture,
  createBookPageTexture,
  createChessboardTexture,
  createPortraitTexture,
  createStripedRugTexture,
  createWoodFloorTexture,
  drawTypewriterPaper,
} from "../utils/textures";
import { BOOK_PAGES, PROJECTS } from "../data/portfolio";

function SteamWisps({ position }) {
  const groupRef = useRef();
  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.children.forEach((m, i) => {
      const cycle = (t * 0.65 + i * 0.33) % 1;
      m.position.y = cycle * 0.42;
      m.position.x = Math.sin(t * 2 + i * 2) * 0.03;
      m.scale.setScalar(0.7 + cycle * 0.9);
      m.material.opacity = (1 - cycle) * 0.32;
    });
  });

  return (
    <group ref={groupRef} position={position}>
      {[0, 1, 2].map((i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.04, 10, 10]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.28} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function ChessPiece({ x, z, isLight, kind }) {
  const col = isLight ? "#F3E6CE" : "#1F1D1B";
  const h = kind === "king" ? 0.24 : kind === "queen" ? 0.21 : kind === "rook" ? 0.16 : 0.12;
  return (
    <group position={[x, 0, z]}>
      <mesh castShadow position={[0, h / 2, 0]}>
        <cylinderGeometry args={[0.026, 0.046, h, 14]} />
        <meshStandardMaterial color={col} roughness={0.35} metalness={0.18} />
      </mesh>
      <mesh castShadow position={[0, h + 0.022, 0]}>
        <sphereGeometry args={[kind === "king" || kind === "queen" ? 0.034 : 0.028, 12, 12]} />
        <meshStandardMaterial color={col} roughness={0.3} metalness={0.22} />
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
  const kiteRef = useRef();
  const keyRowsRef = useRef();
  const artifactRefs = useRef([]);

  const textures = useMemo(() => {
    const floor = createWoodFloorTexture();
    const rug = createStripedRugTexture();
    const portrait = createPortraitTexture();
    const chess = createChessboardTexture();
    const bookCover = createBookCoverTexture();
    const pages = BOOK_PAGES.map((p) => createBookPageTexture(p));
    return { floor, rug, portrait, chess, bookCover, pages };
  }, []);

  // Dedicated dynamic CanvasTexture for the live 3D typewriter paper
  const { paperCanvas, paperTex } = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    drawTypewriterPaper(canvas, "");
    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    return { paperCanvas: canvas, paperTex: tex };
  }, []);

  useEffect(() => {
    drawTypewriterPaper(paperCanvas, typeText);
    paperTex.needsUpdate = true;
  }, [typeText, paperCanvas, paperTex]);

  useEffect(() => {
    return () => {
      textures.floor.dispose();
      textures.rug.dispose();
      textures.portrait.dispose();
      textures.chess.dispose();
      textures.bookCover.dispose();
      textures.pages.forEach((p) => p.dispose());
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

    // Smooth openable 3D book cover hinge
    if (coverHingeRef.current) {
      const targetAngle = bookOpen ? Math.PI * 0.92 : 0;
      coverHingeRef.current.rotation.z = THREE.MathUtils.lerp(
        coverHingeRef.current.rotation.z,
        targetAngle,
        0.09
      );
    }

    // Spinning blue-gold globe on desk
    if (globeRef.current && !reducedMotion) {
      globeRef.current.rotation.y += delta * 0.55;
    }

    // Gentle sway on hanging Gujarat kite
    if (kiteRef.current && !reducedMotion) {
      kiteRef.current.rotation.z = Math.sin(t * 0.9) * 0.06;
    }

    // Floating shelf artifacts hover response
    artifactRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const isHov = hoveredSlot === idx;
      const baseRot = isHov ? delta * 1.8 : delta * 0.35;
      if (!reducedMotion) mesh.rotation.y += baseRot;
      const targetScale = isHov ? 1.18 : 1.0;
      mesh.scale.setScalar(THREE.MathUtils.lerp(mesh.scale.x, targetScale, 0.12));
    });

    // Bounce typewriter key on live typing
    if (keyRowsRef.current) {
      const elapsed = (Date.now() - lastKeyTick) / 1000;
      const press = elapsed < 0.1 ? Math.sin((elapsed / 0.1) * Math.PI) * -0.025 : 0;
      keyRowsRef.current.position.y = 0.13 + press;
    }
  });

  const activePageTex = textures.pages[bookPageIndex % textures.pages.length];

  return (
    <group position={[0, 0, 0]}>
      {/* PREMIUM WARM STUDIO LIGHTING RIG */}
      {/* Soft natural ambient lighting */}
      <hemisphereLight args={["#FFF7E8", "#826044", 1.25]} />

      {/* Main golden sunlight with higher-resolution shadows */}
      <directionalLight
        position={[-4.5, 8, 5.5]}
        intensity={2.4}
        color="#FFF0D4"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={0.5}
        shadow-camera-far={25}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={8}
        shadow-camera-bottom={-7}
        shadow-bias={-0.00012}
        shadow-normalBias={0.035}
        shadow-radius={5}
      />

      {/* Soft natural fill from the window side */}
      <directionalLight
        position={[5, 5, -2]}
        intensity={0.75}
        color="#FFD9A6"
      />

      {/* Warm bookshelf illumination */}
      <pointLight
        position={[-3.8, 3.6, -3.5]}
        intensity={1.1}
        color="#FFCA82"
        distance={7}
      />

      {/* Golden desk illumination */}
      <pointLight
        position={[1.8, 3.2, 0]}
        intensity={0.75}
        color="#FFE4B5"
        distance={6}
      />

      {/* Soft cool fill for object contrast */}
      <pointLight
        position={[-2, 2.8, 3.5]}
        intensity={0.3}
        color="#C8D9FF"
        distance={8}
      />

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 12]} />
        <meshStandardMaterial map={textures.floor} roughness={0.62} />
      </mesh>

      {/* Striped Woven Rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.1, 0.015, 2.25]} receiveShadow>
        <planeGeometry args={[5.2, 3.2]} />
        <meshStandardMaterial map={textures.rug} roughness={0.9} />
      </mesh>

      {/* Back Wall + Baseboard */}
      <mesh position={[0, 2.75, -5.4]} receiveShadow>
        <boxGeometry args={[14, 5.6, 0.2]} />
        <meshStandardMaterial color="#DFCBB0" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.14, -5.28]}>
        <boxGeometry args={[14, 0.28, 0.08]} />
        <meshStandardMaterial color="#6D4B31" roughness={0.55} />
      </mesh>

      {/* Left Wall */}
      <mesh position={[-6.8, 2.75, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[12, 5.6, 0.2]} />
        <meshStandardMaterial color="#D4BE9F" roughness={0.88} />
      </mesh>

      {/* Right Wall with Glowing Sunlit Window */}
      <mesh position={[6.8, 2.75, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <boxGeometry args={[12, 5.6, 0.2]} />
        <meshStandardMaterial color="#D4BE9F" roughness={0.88} />
      </mesh>
      <group position={[6.62, 2.65, -0.6]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh>
          <planeGeometry args={[3.6, 2.7]} />
          <meshBasicMaterial color="#FFF3D1" />
        </mesh>
        {/* Window Mullions */}
        <mesh position={[0, 0, 0.04]}>
          <boxGeometry args={[0.1, 2.75, 0.08]} />
          <meshStandardMaterial color="#5C3D28" />
        </mesh>
        <mesh position={[0, 0, 0.04]}>
          <boxGeometry args={[3.65, 0.1, 0.08]} />
          <meshStandardMaterial color="#5C3D28" />
        </mesh>
      </group>
      {/* Translucent Sunbeam Shaft */}
      <mesh position={[3.8, 1.85, -0.2]} rotation={[0, 0, -0.62]}>
        <planeGeometry args={[3.2, 5.6]} />
        <meshBasicMaterial
          color="#FFEAB8"
          transparent
          opacity={0.08}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Framed "K" Portrait on Back Wall */}
      <group position={[0.5, 3.05, -5.24]}>
        <mesh castShadow>
          <boxGeometry args={[1.55, 1.98, 0.09]} />
          <meshStandardMaterial color="#3B291C" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0, 0.052]}>
          <planeGeometry args={[1.38, 1.8]} />
          <meshBasicMaterial map={textures.portrait} />
        </mesh>
      </group>

      {/* Hanging Kite Accent (nod to Gujarat) */}
      <group ref={kiteRef} position={[3.4, 3.9, -4.4]}>
        <mesh rotation={[0, -0.25, Math.PI / 4]}>
          <planeGeometry args={[0.72, 0.72]} />
          <meshStandardMaterial color="#D96B43" roughness={0.6} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.58, 0.02]}>
          <coneGeometry args={[0.1, 0.24, 4]} />
          <meshStandardMaterial color="#E8B960" side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* ================= THE LOOT / PROJECTS SHELF ================= */}
      <group position={[-3.85, 0, -4.45]} rotation={[0, 0.28, 0]}>
        {/* Wooden Cabinet Frame */}
        <mesh position={[0, 2.0, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.0, 4.0, 0.7]} />
          <meshStandardMaterial color="#5E3E26" roughness={0.55} />
        </mesh>
        {/* Recessed Shelves Backing */}
        <mesh position={[0, 2.1, 0.16]}>
          <boxGeometry args={[2.72, 3.55, 0.42]} />
          <meshStandardMaterial color="#2C231D" roughness={0.75} />
        </mesh>
        {/* Horizontal Shelf Boards */}
        {[1.1, 2.15, 3.15].map((sy, i) => (
          <mesh key={i} position={[0, sy, 0.25]} castShadow receiveShadow>
            <boxGeometry args={[2.82, 0.09, 0.62]} />
            <meshStandardMaterial color="#7C5335" roughness={0.5} />
          </mesh>
        ))}

        {/* 4 Clickable Interactive 3D Project Artifacts */}
        {PROJECTS.map((proj, idx) => {
          const sx = idx % 2 === 0 ? -0.68 : 0.68;
          const sy = idx < 2 ? 2.52 : 1.5;
          const sz = 0.48;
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
                {idx === 0 && <boxGeometry args={[0.52, 0.52, 0.28]} />}
                {idx === 1 && <octahedronGeometry args={[0.31, 0]} />}
                {idx === 2 && <torusKnotGeometry args={[0.2, 0.06, 48, 12]} />}
                {idx === 3 && <dodecahedronGeometry args={[0.3, 0]} />}
                <meshStandardMaterial
                  color={proj.accent}
                  emissive={proj.accent}
                  emissiveIntensity={isHov ? 0.95 : 0.35}
                  roughness={0.22}
                  metalness={0.65}
                />
              </mesh>
              <mesh position={[0, -0.34, 0]}>
                <cylinderGeometry args={[0.28, 0.32, 0.06, 20]} />
                <meshStandardMaterial color="#D4AF6A" metalness={0.85} roughness={0.25} />
              </mesh>
            </group>
          );
        })}

        {/* Warm accent light glowing over shelf */}
        <pointLight position={[0, 3.6, 0.9]} intensity={1.3} color="#FFE4B5" distance={4.5} />
      </group>

      {/* ================= MAIN STUDIO DESK ================= */}
      <group position={[0, 0, -1.6]}>
        {/* Desktop Slab */}
        <mesh position={[0, 1.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.2, 0.12, 2.0]} />
          <meshStandardMaterial color="#A87A50" roughness={0.44} />
        </mesh>
        {/* 4 Legs */}
        {[
          [-2.35, 0.58, -0.78],
          [2.35, 0.58, -0.78],
          [-2.35, 0.58, 0.78],
          [2.35, 0.58, 0.78],
        ].map((p, i) => (
          <mesh key={i} position={p} castShadow>
            <boxGeometry args={[0.14, 1.18, 0.14]} />
            <meshStandardMaterial color="#4A3220" roughness={0.6} />
          </mesh>
        ))}

        {/* Architectural Brass Desk Lamp */}
        <group position={[2.1, 1.26, -0.45]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.18, 0.22, 0.05, 20]} />
            <meshStandardMaterial color="#C5A267" metalness={0.85} roughness={0.24} />
          </mesh>
          <mesh position={[0, 0.52, 0]} castShadow>
            <cylinderGeometry args={[0.025, 0.025, 1.05, 12]} />
            <meshStandardMaterial color="#C5A267" metalness={0.85} roughness={0.24} />
          </mesh>
          <mesh position={[-0.22, 0.96, 0.1]} rotation={[0, 0, 0.42]} castShadow>
            <coneGeometry args={[0.25, 0.24, 24, 1, true]} />
            <meshStandardMaterial color="#E07A5F" side={THREE.DoubleSide} roughness={0.4} />
          </mesh>
        </group>

        {/* Spinning 3D Blue-and-Gold Globe */}
        <group position={[1.38, 1.26, -0.22]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.16, 0.2, 0.05, 20]} />
            <meshStandardMaterial color="#C5A267" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.18, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.32, 12]} />
            <meshStandardMaterial color="#C5A267" metalness={0.85} roughness={0.25} />
          </mesh>
          <group ref={globeRef} position={[0, 0.44, 0]}>
            <mesh castShadow>
              <sphereGeometry args={[0.26, 24, 24]} />
              <meshStandardMaterial color="#1F6FD6" emissive="#0B2E66" emissiveIntensity={0.45} roughness={0.32} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.29, 0.012, 10, 48]} />
              <meshStandardMaterial color="#D4AF6A" metalness={0.88} roughness={0.22} />
            </mesh>
          </group>
        </group>

        {/* Steaming Desk Coffee Mug */}
        <group position={[0.92, 1.35, 0.45]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.085, 0.075, 0.18, 18]} />
            <meshStandardMaterial color="#FAF6EC" roughness={0.35} />
          </mesh>
          <SteamWisps position={[0, 0.12, 0]} />
        </group>

        {/* ================= OPENABLE 3D HARDCOVER BOOK ("JOURNEY & SKILLS") ================= */}
        <group
          position={[0.06, 1.28, 0.12]}
          rotation={[0, -0.08, 0]}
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
          {/* Back Hard Cover */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.88, 0.04, 1.12]} />
            <meshStandardMaterial color="#7C2629" roughness={0.55} />
          </mesh>
          {/* Thick Right Page Block (updates reliably on page turn) */}
          <mesh position={[0.01, 0.055, 0]} receiveShadow>
            <boxGeometry args={[0.82, 0.07, 1.05]} />
            <meshStandardMaterial key={`page-${bookPageIndex}`} map={activePageTex} roughness={0.85} />
          </mesh>
          {/* Hinged Front Cover with Cream Inside Sheet */}
          <group ref={coverHingeRef} position={[-0.42, 0.095, 0]}>
            <mesh position={[0.42, 0, 0]} castShadow>
              <boxGeometry args={[0.88, 0.036, 1.12]} />
              <meshStandardMaterial map={textures.bookCover} roughness={0.48} />
            </mesh>
            <mesh position={[0.42, -0.022, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.8, 1.04]} />
              <meshStandardMaterial color="#FAF3E3" roughness={0.9} side={THREE.DoubleSide} />
            </mesh>
          </group>
        </group>

        {/* ================= INTERACTIVE 3D VINTAGE RED TYPEWRITER ================= */}
        <group position={[-1.65, 1.26, 0.12]} rotation={[0, 0.26, 0]}>
          {/* Main Coral-Red Body */}
          <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.92, 0.16, 0.68]} />
            <meshStandardMaterial color="#D94B43" roughness={0.35} metalness={0.22} />
          </mesh>
          {/* Sloped Upper Back Housing */}
          <mesh position={[0, 0.22, -0.14]} castShadow>
            <boxGeometry args={[0.9, 0.2, 0.34]} />
            <meshStandardMaterial color="#C83F37" roughness={0.35} metalness={0.22} />
          </mesh>
          {/* Black Metallic Platen Roller */}
          <mesh position={[0, 0.34, -0.12]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.065, 0.065, 0.98, 20]} />
            <meshStandardMaterial color="#1E1C1A" roughness={0.45} metalness={0.5} />
          </mesh>

          {/* Animated Metallic Key Grid (3 rows) */}
          <group ref={keyRowsRef} position={[0, 0.13, 0.16]}>
            {[0, 1, 2].map((row) =>
              [-0.32, -0.21, -0.1, 0.01, 0.12, 0.23, 0.34].map((kx, colIdx) => (
                <mesh
                  key={`${row}-${colIdx}`}
                  position={[kx, 0.06 - row * 0.025, -row * 0.095 + 0.12]}
                >
                  <cylinderGeometry args={[0.032, 0.036, 0.025, 14]} />
                  <meshStandardMaterial color="#FAF6EC" roughness={0.35} metalness={0.18} />
                </mesh>
              ))
            )}
          </group>

          {/* White Paper Sheet Displaying Live Typed Text */}
          <mesh position={[0, 0.62, -0.22]} rotation={[-0.22, 0, 0]} castShadow>
            <planeGeometry args={[0.66, 0.66]} />
            <meshBasicMaterial map={paperTex} side={THREE.DoubleSide} />
          </mesh>
        </group>
      </group>

      {/* ================= COZY LOUNGE: ARMCHAIRS & 3D CHESS TABLE ================= */}
      {/* Low Wooden Coffee Table */}
      <group position={[1.55, 0, 2.2]}>
        <mesh position={[0, 0.62, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.65, 0.08, 1.15]} />
          <meshStandardMaterial color="#7C5133" roughness={0.48} />
        </mesh>
        {[
          [-0.72, 0.3, -0.48],
          [0.72, 0.3, -0.48],
          [-0.72, 0.3, 0.48],
          [0.72, 0.3, 0.48],
        ].map((p, i) => (
          <mesh key={i} position={p} castShadow>
            <cylinderGeometry args={[0.04, 0.03, 0.6, 12]} />
            <meshStandardMaterial color="#422B1B" />
          </mesh>
        ))}

        {/* 3D Chessboard + Sculpted Pieces */}
        <mesh position={[0, 0.68, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.92, 0.04, 0.92]} />
          <meshStandardMaterial map={textures.chess} roughness={0.38} />
        </mesh>
        <group position={[0, 0.7, 0]}>
          {chessPieces.map((cp, i) => (
            <ChessPiece key={i} {...cp} />
          ))}
        </group>

        {/* Two Steaming Tea/Coffee Cups */}
        <group position={[-0.6, 0.72, 0.25]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.07, 0.06, 0.12, 16]} />
            <meshStandardMaterial color="#FAF6EC" />
          </mesh>
          <SteamWisps position={[0, 0.09, 0]} />
        </group>
        <group position={[0.62, 0.72, -0.2]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.07, 0.06, 0.12, 16]} />
            <meshStandardMaterial color="#D96B43" />
          </mesh>
          <SteamWisps position={[0, 0.09, 0]} />
        </group>
      </group>

      {/* Two Mid-Century Armchairs */}
      {[
        { pos: [-0.45, 0, 2.2], rotY: Math.PI / 2 - 0.18, pillow: "#D96B43" },
        { pos: [3.55, 0, 2.2], rotY: -Math.PI / 2 + 0.18, pillow: "#1F4E5F" },
      ].map((chair, i) => (
        <group key={i} position={chair.pos} rotation={[0, chair.rotY, 0]}>
          {/* Seat */}
          <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.05, 0.18, 0.95]} />
            <meshStandardMaterial color="#D8BC8E" roughness={0.78} />
          </mesh>
          {/* Backrest */}
          <mesh position={[0, 0.96, -0.38]} rotation={[-0.14, 0, 0]} castShadow>
            <boxGeometry args={[1.05, 0.85, 0.18]} />
            <meshStandardMaterial color="#D8BC8E" roughness={0.78} />
          </mesh>
          {/* Accent Pillow */}
          <mesh position={[0, 0.74, -0.22]} rotation={[-0.28, 0.08, 0]}>
            <boxGeometry args={[0.48, 0.4, 0.14]} />
            <meshStandardMaterial color={chair.pillow} roughness={0.85} />
          </mesh>
          {/* Wooden Frame */}
          {[
            [-0.45, 0.24, -0.38],
            [0.45, 0.24, -0.38],
            [-0.45, 0.24, 0.38],
            [0.45, 0.24, 0.38],
          ].map((lp, j) => (
            <mesh key={j} position={lp} castShadow>
              <cylinderGeometry args={[0.032, 0.025, 0.48, 10]} />
              <meshStandardMaterial color="#593A23" />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}
