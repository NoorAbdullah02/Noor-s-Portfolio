import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COUNT = 70;
const LINK_DISTANCE = 2.1;
const PALETTE = ["#3b82f6", "#0ea5e9", "#06b6d4"];

// Always the same layout, so the picture doesn't jump between visits.
const random = (seed) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

// A slowly turning web of connected points, loosely a neural network.
function Network({ pointer }) {
  const group = useRef();
  const { points, lines } = useMemo(() => {
    const nodes = Array.from({ length: COUNT }, (_, i) => new THREE.Vector3((random(i + 1) - 0.5) * 13, (random(i + 101) - 0.5) * 7, (random(i + 201) - 0.5) * 4));
    const colors = nodes.flatMap((_, i) => new THREE.Color(PALETTE[i % PALETTE.length]).toArray());
    const segments = [];
    nodes.forEach((a, i) => nodes.slice(i + 1).forEach((b) => {
      if (a.distanceTo(b) < LINK_DISTANCE) segments.push(...a.toArray(), ...b.toArray());
    }));
    const pointGeometry = new THREE.BufferGeometry().setFromPoints(nodes);
    pointGeometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute("position", new THREE.Float32BufferAttribute(segments, 3));
    return { points: pointGeometry, lines: lineGeometry };
  }, []);

  useFrame(({ clock }) => {
    if (!group.current) return;
    const t = clock.elapsedTime;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, Math.sin(t * 0.12) * 0.25 + pointer.current.x * 0.2, 0.05);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, Math.cos(t * 0.1) * 0.08 - pointer.current.y * 0.12, 0.05);
  });

  return (
    <group ref={group}>
      <points geometry={points}>
        <pointsMaterial size={0.09} vertexColors transparent opacity={0.8} depthWrite={false} />
      </points>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color="#60a5fa" transparent opacity={0.22} depthWrite={false} />
      </lineSegments>
    </group>
  );
}

export default function NetworkScene() {
  const holder = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(holder.current);
    const onMove = (e) => {
      pointer.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: 1 - (e.clientY / window.innerHeight) * 2 };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={holder} className="h-full w-full">
      <Canvas frameloop={visible ? "always" : "never"} dpr={[1, 1.5]} camera={{ position: [0, 0, 7], fov: 50 }} gl={{ alpha: true, antialias: true }}>
        <Network pointer={pointer} />
      </Canvas>
    </div>
  );
}
