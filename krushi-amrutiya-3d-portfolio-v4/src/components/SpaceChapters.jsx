import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

export default function SpaceChapters({ progressRef, pointerRef, reducedMotion }) {
  const globeRef = useRef();
  const ringsRef = useRef();
  const tunnelRef = useRef();

  // Golden + blue + ivory neural globe surface points
  const { globePositions, globeColors, arcPositions } = useMemo(() => {
    const count = 1500;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const nodes = [];
    const cBlue = new THREE.Color("#4DA6FF");
    const cCyan = new THREE.Color("#A8E6FF");
    const cGold = new THREE.Color("#F5C86B");

    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      const r = 3.25 + (Math.random() - 0.5) * 0.22;
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      const mix = Math.random();
      const chosen = mix > 0.88 ? cGold : mix > 0.4 ? cBlue : cCyan;
      col[i * 3] = chosen.r;
      col[i * 3 + 1] = chosen.g;
      col[i * 3 + 2] = chosen.b;

      if (i % 24 === 0 && nodes.length < 52) {
        nodes.push(new THREE.Vector3(x, y, z));
      }
    }

    // Neural connection line segments between close surface nodes
    const linePts = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 2.35) {
          linePts.push(nodes[i].x, nodes[i].y, nodes[i].z);
          linePts.push(nodes[j].x, nodes[j].y, nodes[j].z);
        }
      }
    }

    return {
      globePositions: pos,
      globeColors: col,
      arcPositions: new Float32Array(linePts),
    };
  }, []);

  // 3,200 golden/ivory starburst vortex particles for "WHY ME?" tunnel
  const { tunnelPositions, tunnelColors } = useMemo(() => {
    const count = 3200;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const gold = new THREE.Color("#F5D17F");
    const white = new THREE.Color("#FFF6E5");
    const azure = new THREE.Color("#68B5FF");

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.85 + Math.pow(Math.random(), 0.75) * 6.8;
      const z = -10 + Math.random() * 22;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = Math.sin(angle) * radius;
      pos[i * 3 + 2] = z;

      const pick = Math.random();
      const c = pick > 0.72 ? white : pick > 0.16 ? gold : azure;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { tunnelPositions: pos, tunnelColors: col };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const p = progressRef.current;

    if (globeRef.current && !reducedMotion) {
      globeRef.current.rotation.y += delta * 0.14;
      globeRef.current.rotation.x = THREE.MathUtils.lerp(
        globeRef.current.rotation.x,
        pointerRef.current.y * 0.18 + 0.16,
        0.04
      );
    }

    if (ringsRef.current && !reducedMotion) {
      ringsRef.current.rotation.z = t * 0.08;
    }

    if (tunnelRef.current) {
      // Scale & swirl intensity peak around WHY ME chapter (progress ~ 0.14)
      const nearTunnel = 1 - Math.min(Math.abs(p - 0.14) / 0.14, 1);
      const targetScale = 0.85 + nearTunnel * 0.65;
      tunnelRef.current.scale.setScalar(
        THREE.MathUtils.lerp(tunnelRef.current.scale.x, targetScale, 0.08)
      );
      if (!reducedMotion) {
        tunnelRef.current.rotation.z += delta * (0.04 + nearTunnel * 0.24);
      }
      tunnelRef.current.visible = p < 0.42;
    }
  });

  return (
    <group position={[0, 42, 0]}>
      {/* Deep glowing core behind neural globe */}
      <pointLight position={[0, 0.5, 4]} intensity={2.4} color="#58A6FF" distance={22} />
      <pointLight position={[-4, 2, -2]} intensity={1.8} color="#F5C86B" distance={18} />

      {/* Neural Sphere Group */}
      <group ref={globeRef}>
        <mesh>
          <sphereGeometry args={[3.05, 36, 36]} />
          <meshBasicMaterial color="#0A1B3D" wireframe transparent opacity={0.34} />
        </mesh>

        {/* Glowing rim core */}
        <mesh>
          <sphereGeometry args={[2.9, 32, 32]} />
          <meshStandardMaterial
            color="#06122B"
            emissive="#14438F"
            emissiveIntensity={0.75}
            roughness={0.4}
            transparent
            opacity={0.78}
          />
        </mesh>

        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" count={globePositions.length / 3} array={globePositions} itemSize={3} />
            <bufferAttribute attach="attributes-color" count={globeColors.length / 3} array={globeColors} itemSize={3} />
          </bufferGeometry>
          <pointsMaterial size={0.075} vertexColors transparent opacity={0.95} depthWrite={false} />
        </points>

        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" count={arcPositions.length / 3} array={arcPositions} itemSize={3} />
          </bufferGeometry>
          <lineBasicMaterial color="#6BC3FF" transparent opacity={0.42} />
        </lineSegments>
      </group>

      {/* Orbital gold rings */}
      <group ref={ringsRef}>
        <mesh rotation={[Math.PI / 2.2, 0.28, 0]}>
          <torusGeometry args={[4.4, 0.014, 12, 100]} />
          <meshBasicMaterial color="#F5C86B" transparent opacity={0.38} />
        </mesh>
        <mesh rotation={[Math.PI / 1.85, -0.35, 0]}>
          <torusGeometry args={[5.1, 0.01, 12, 100]} />
          <meshBasicMaterial color="#6BB4FF" transparent opacity={0.28} />
        </mesh>
      </group>

      {/* Golden Starburst Vortex / Particle Tunnel */}
      <group ref={tunnelRef} position={[0, 0, 2.2]}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" count={tunnelPositions.length / 3} array={tunnelPositions} itemSize={3} />
            <bufferAttribute attach="attributes-color" count={tunnelColors.length / 3} array={tunnelColors} itemSize={3} />
          </bufferGeometry>
          <pointsMaterial
            size={0.068}
            vertexColors
            transparent
            opacity={0.86}
            depthWrite={false}
          />
        </points>
      </group>
    </group>
  );
}
