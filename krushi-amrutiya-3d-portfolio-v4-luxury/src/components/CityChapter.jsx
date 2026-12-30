import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { createBuildingWindowTexture } from "../utils/textures";

export default function CityChapter({ reducedMotion }) {
  const orbsRef = useRef();
  const winTex = useMemo(() => createBuildingWindowTexture(), []);

  useEffect(() => {
    return () => {
      winTex.dispose();
    };
  }, [winTex]);

  const buildings = useMemo(() => {
    const arr = [];
    for (let gx = -5; gx <= 5; gx++) {
      for (let gz = -4; gz <= 2; gz++) {
        // Clear center flight corridor
        if (Math.abs(gx) === 0 && gz > -2) continue;
        const w = 1.1 + (Math.abs(Math.sin(gx * 7.1 + gz * 3.7)) * 0.7);
        const d = 1.1 + (Math.abs(Math.cos(gx * 2.3 + gz * 5.9)) * 0.7);
        const h = 1.8 + Math.pow(Math.abs(Math.sin(gx * 1.9 + gz * 2.1)), 1.3) * 5.8;
        arr.push({
          x: gx * 2.65 + (Math.sin(gz * 3.1) * 0.25),
          z: gz * 2.65 - 1.0,
          w,
          d,
          h,
          color: (gx + gz) % 3 === 0 ? "#1C3566" : "#102145",
        });
      }
    }
    return arr;
  }, []);

  const orbs = useMemo(() => {
    const labels = [
      [-2.8, 10.4, -2.5, "#FFD166"],
      [2.6, 10.8, -3.2, "#FF9F1C"],
      [-0.6, 11.4, -4.4, "#FFE6A7"],
      [1.2, 9.6, -2.0, "#FFFFFF"],
      [-1.7, 9.2, -3.6, "#F77F00"],
      [3.4, 9.8, -1.8, "#FFD166"],
    ];
    return labels;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (orbsRef.current && !reducedMotion) {
      orbsRef.current.children.forEach((child, i) => {
        if (!orbs[i]) return;
        child.position.y = orbs[i][1] + Math.sin(t * 1.4 + i * 1.2) * 0.26;
      });
    }
  });

  return (
    <group>
      {/* Night Miniature Cityscape */}
      <group position={[0, 14.5, 0]}>
        <pointLight position={[0, 6.5, 4]} intensity={2.2} color="#3B82F6" distance={24} />
        <pointLight position={[-6, 4.5, -2]} intensity={1.6} color="#60A5FA" distance={20} />

        {/* City ground plate with glowing avenue */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -2]}>
          <planeGeometry args={[36, 30]} />
          <meshStandardMaterial color="#050D1E" roughness={0.8} metalness={0.2} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -2]}>
          <planeGeometry args={[1.65, 28]} />
          <meshBasicMaterial color="#38BDF8" transparent opacity={0.38} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, -2]}>
          <planeGeometry args={[0.14, 28]} />
          <meshBasicMaterial color="#FFE09E" transparent opacity={0.85} />
        </mesh>

        {buildings.map((b, i) => (
          <mesh key={i} position={[b.x, b.h / 2, b.z]}>
            <boxGeometry args={[b.w, b.h, b.d]} />
            <meshStandardMaterial
              color={b.color}
              map={winTex}
              emissive="#1D4ED8"
              emissiveMap={winTex}
              emissiveIntensity={0.85}
              roughness={0.45}
              metalness={0.35}
            />
          </mesh>
        ))}
      </group>

      {/* Warm Amber Dawn Transition Orbs */}
      <pointLight position={[0, 10.2, -1]} intensity={2.6} color="#FF9F1C" distance={16} />
      <group ref={orbsRef}>
        {orbs.map(([x, y, z, col], i) => (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.2 + (i % 2) * 0.09, 20, 20]} />
            <meshStandardMaterial
              color={col}
              emissive={col}
              emissiveIntensity={1.6}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
