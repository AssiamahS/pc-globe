"use client";

import { Html, OrbitControls, Stars } from "@react-three/drei";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Suspense, useMemo, useRef, useState } from "react";
import {
  AdditiveBlending,
  BackSide,
  type Group,
  type Mesh,
  TextureLoader,
} from "three";
import { type City, cities, latLngToVec3, popColor } from "@/data/cities";

// Three.js's own example planet textures — public domain, CDN-hosted by
// the official Three.js project. Swap for higher-res NASA Visible Earth
// later if you want to ship it.
const TEX = {
  day: "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg",
  normal: "https://threejs.org/examples/textures/planets/earth_normal_2048.jpg",
  specular:
    "https://threejs.org/examples/textures/planets/earth_specular_2048.jpg",
  clouds: "https://threejs.org/examples/textures/planets/earth_clouds_1024.png",
};

const EARTH_RADIUS = 1;
/** Markers sit slightly above the surface so they don't z-fight with the texture. */
const MARKER_RADIUS = 1.012;

function Earth({ children }: { children?: React.ReactNode }) {
  const earthRef = useRef<Mesh>(null!);
  const cloudsRef = useRef<Mesh>(null!);
  const groupRef = useRef<Group>(null!);

  const [day, normal, specular, clouds] = useLoader(TextureLoader, [
    TEX.day,
    TEX.normal,
    TEX.specular,
    TEX.clouds,
  ]);

  // Slow auto-rotation. We rotate the WHOLE group so the city markers stay
  // pinned to the surface as the Earth turns.
  useFrame((_, dt) => {
    groupRef.current.rotation.y += dt * 0.06;
    cloudsRef.current.rotation.y += dt * 0.025; // clouds drift slightly
  });

  return (
    <group ref={groupRef}>
      {/* Earth surface */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[EARTH_RADIUS, 96, 96]} />
        <meshPhongMaterial
          map={day}
          normalMap={normal}
          specularMap={specular}
          shininess={6}
        />
      </mesh>

      {/* Cloud layer (slightly larger sphere, transparent) */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[EARTH_RADIUS + 0.005, 96, 96]} />
        <meshPhongMaterial map={clouds} transparent opacity={0.4} />
      </mesh>

      {children}
    </group>
  );
}

/**
 * Cheap-and-good atmosphere effect: a back-side sphere with a Fresnel
 * shader that brightens at the edges. NOT inside the rotating group, so
 * the rim glow stays put.
 */
function Atmosphere() {
  return (
    <mesh scale={1.18}>
      <sphereGeometry args={[1, 96, 96]} />
      <shaderMaterial
        transparent
        side={BackSide}
        blending={AdditiveBlending}
        depthWrite={false}
        vertexShader={`
          varying vec3 vNormal;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          varying vec3 vNormal;
          void main() {
            float intensity = pow(0.65 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
            gl_FragColor = vec4(0.30, 0.60, 1.00, 1.0) * intensity;
          }
        `}
      />
    </mesh>
  );
}

/**
 * One city marker — a small sphere on the Earth's surface, color-coded by
 * population, with hover state. The hover handler bubbles up via props
 * so the parent can render a single shared HTML tooltip.
 */
function CityMarker({
  city,
  onHover,
  onLeave,
}: {
  city: City;
  onHover: (c: City) => void;
  onLeave: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const position = useMemo(
    () => latLngToVec3(city.lat, city.lng, MARKER_RADIUS),
    [city],
  );
  const color = useMemo(() => popColor(city.pop), [city.pop]);
  // Marker size scales with √population so visually it tracks
  const baseSize = 0.008 + Math.sqrt(city.pop) * 0.004;

  return (
    <mesh
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        onHover(city);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        onLeave();
        document.body.style.cursor = "auto";
      }}
    >
      <sphereGeometry args={[hovered ? baseSize * 1.6 : baseSize, 16, 16]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

function CityMarkers({
  onHover,
  onLeave,
}: {
  onHover: (c: City) => void;
  onLeave: () => void;
}) {
  return (
    <>
      {cities.map((c) => (
        <CityMarker
          key={`${c.name}-${c.country}`}
          city={c}
          onHover={onHover}
          onLeave={onLeave}
        />
      ))}
    </>
  );
}

/**
 * The HTML tooltip lives outside the rotating Earth group so it doesn't
 * spin with the planet. We position it at the world-space position of
 * the currently hovered city, projected to screen coords by drei's <Html>.
 */
function CityTooltip({ city }: { city: City | null }) {
  if (!city) return null;
  const position = latLngToVec3(city.lat, city.lng, MARKER_RADIUS + 0.02);
  return (
    <Html
      position={position}
      distanceFactor={6}
      style={{ pointerEvents: "none" }}
    >
      <div
        style={{
          background: "rgba(10, 12, 24, 0.92)",
          border: `1px solid ${popColor(city.pop)}`,
          borderRadius: 10,
          padding: "10px 14px",
          color: "#fff",
          fontFamily: "var(--font-geist-sans), -apple-system, sans-serif",
          fontSize: 12,
          minWidth: 160,
          backdropFilter: "blur(8px)",
          boxShadow: `0 4px 20px ${popColor(city.pop)}33`,
          transform: "translate(12px, -100%)",
          whiteSpace: "nowrap",
        }}
      >
        <div style={{ fontSize: 14, fontWeight: 700 }}>{city.name}</div>
        <div style={{ color: "#94a3b8", fontSize: 11 }}>{city.country}</div>
        <div
          style={{
            color: popColor(city.pop),
            fontSize: 13,
            fontWeight: 600,
            marginTop: 4,
          }}
        >
          {city.pop.toFixed(1)}M people
        </div>
      </div>
    </Html>
  );
}

export default function Globe() {
  const [hovered, setHovered] = useState<City | null>(null);

  return (
    <Canvas
      camera={{ position: [0, 0, 3], fov: 45 }}
      gl={{ antialias: true }}
      dpr={[1, 2]}
    >
      <color attach="background" args={["#000010"]} />

      <ambientLight intensity={0.18} />
      <directionalLight position={[5, 3, 5]} intensity={1.6} />

      <Suspense fallback={null}>
        <Earth>
          <CityMarkers onHover={setHovered} onLeave={() => setHovered(null)} />
        </Earth>
      </Suspense>

      <Atmosphere />

      <CityTooltip city={hovered} />

      <Stars
        radius={60}
        depth={50}
        count={6000}
        factor={4}
        saturation={0}
        fade
      />

      <OrbitControls
        enableZoom
        enablePan={false}
        minDistance={1.4}
        maxDistance={6}
        rotateSpeed={0.4}
        zoomSpeed={0.6}
        enableDamping
        dampingFactor={0.08}
      />
    </Canvas>
  );
}
