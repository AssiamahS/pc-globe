"use client";

import { Html, OrbitControls, Stars } from "@react-three/drei";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import {
  AdditiveBlending,
  BackSide,
  type Group,
  type Mesh,
  TextureLoader,
  Vector3,
} from "three";
import { type City, latLngToVec3, popColor } from "@/data/cities";

const TEX = {
  day: "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg",
  normal: "https://threejs.org/examples/textures/planets/earth_normal_2048.jpg",
  specular:
    "https://threejs.org/examples/textures/planets/earth_specular_2048.jpg",
  clouds: "https://threejs.org/examples/textures/planets/earth_clouds_1024.png",
};

const EARTH_RADIUS = 1;
const MARKER_RADIUS = 1.012;

interface GlobeProps {
  /** Filtered city list to render as markers + tooltip targets */
  cities: City[];
  paused: boolean;
  speed: number;
  /** Sun azimuth in radians, 0 = noon over the prime meridian */
  sunAngle: number;
  /** Ambient light intensity 0..1. 0 = realistic dark side, 1 = fully lit. */
  brightness: number;
  /** When set, the camera smoothly flies to put this city in front */
  flyTo: City | null;
  /** Cleared by parent after animation finishes */
  onFlyComplete: () => void;
}

function Earth({
  paused,
  speed,
  earthEmissiveI,
  children,
}: {
  paused: boolean;
  speed: number;
  earthEmissiveI: number;
  children?: React.ReactNode;
}) {
  const earthRef = useRef<Mesh>(null!);
  const cloudsRef = useRef<Mesh>(null!);
  const groupRef = useRef<Group>(null!);

  const [day, normal, specular, clouds] = useLoader(TextureLoader, [
    TEX.day,
    TEX.normal,
    TEX.specular,
    TEX.clouds,
  ]);

  // Rotate the entire group (Earth + markers) so cities stay pinned to the
  // surface. Pause completely when `paused`. Speed multiplier scales the
  // base rate of 0.06 rad/s.
  useFrame((_, dt) => {
    if (!paused) {
      groupRef.current.rotation.y += dt * 0.06 * speed;
      cloudsRef.current.rotation.y += dt * 0.025 * speed;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={earthRef}>
        <sphereGeometry args={[EARTH_RADIUS, 96, 96]} />
        <meshPhongMaterial
          map={day}
          normalMap={normal}
          specularMap={specular}
          shininess={8}
          // Subtle blue rim where the sun isn't hitting — fakes atmosphere scatter.
          // Fades out as the user drags the brightness slider toward "studio" mode.
          emissive="#0a1530"
          emissiveIntensity={earthEmissiveI}
        />
      </mesh>

      <mesh ref={cloudsRef}>
        <sphereGeometry args={[EARTH_RADIUS + 0.005, 96, 96]} />
        <meshPhongMaterial map={clouds} transparent opacity={0.4} />
      </mesh>

      {children}
    </group>
  );
}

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
      {/* meshBasicMaterial + toneMapped:false makes the marker self-illuminate
          so it stays bright on the night side — looks like city lights. */}
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

function CityMarkers({
  cities,
  onHover,
  onLeave,
}: {
  cities: City[];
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
 * Smoothly flies the camera so that `target` ends up centered in front
 * of the user. Uses a simple lerp on each frame; close enough to the
 * destination → call onComplete and stop animating.
 */
function CameraFlyer({
  target,
  onComplete,
}: {
  target: City | null;
  onComplete: () => void;
}) {
  const { camera } = useThree();
  const goal = useRef<Vector3 | null>(null);
  const animating = useRef(false);

  useEffect(() => {
    if (!target) return;
    // Position the camera ~2.4 units out in the direction of the city,
    // so it ends up centered.
    const [x, y, z] = latLngToVec3(target.lat, target.lng, 2.4);
    goal.current = new Vector3(x, y, z);
    animating.current = true;
  }, [target]);

  useFrame(() => {
    if (!animating.current || !goal.current) return;
    camera.position.lerp(goal.current, 0.08);
    camera.lookAt(0, 0, 0);
    if (camera.position.distanceTo(goal.current) < 0.02) {
      animating.current = false;
      goal.current = null;
      onComplete();
    }
  });

  return null;
}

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

/**
 * Sun light. Position is computed from `sunAngle` — at angle 0, the sun is
 * directly over the +Z direction (camera-facing). Slide it around to change
 * which hemisphere is illuminated.
 */
function SunLight({
  angle,
  intensity,
}: {
  angle: number;
  intensity: number;
}) {
  const distance = 8;
  const x = Math.cos(angle) * distance;
  const z = Math.sin(angle) * distance;
  return (
    <directionalLight
      position={[x, 2.5, z]}
      intensity={intensity}
      color="#fff8e7"
    />
  );
}

export default function Globe({
  cities,
  paused,
  speed,
  sunAngle,
  brightness,
  flyTo,
  onFlyComplete,
}: GlobeProps) {
  const [hovered, setHovered] = useState<City | null>(null);

  // Map brightness 0..1 to:
  //   0.0 = realistic (ambient 0.04, sun 2.4, blue night haze)
  //   1.0 = fully lit (ambient 1.2, sun 0.8, no night haze)
  const ambientI = 0.04 + brightness * 1.2;
  const sunI = 2.4 - brightness * 1.6;
  const earthEmissiveI = 0.35 * (1 - brightness);

  return (
    <Canvas
      camera={{ position: [0, 0, 3], fov: 45 }}
      gl={{ antialias: true }}
      dpr={[1, 2]}
    >
      <color attach="background" args={["#000010"]} />

      <ambientLight intensity={ambientI} />
      <SunLight angle={sunAngle} intensity={sunI} />

      <Suspense fallback={null}>
        <Earth
          paused={paused}
          speed={speed}
          earthEmissiveI={earthEmissiveI}
        >
          <CityMarkers
            cities={cities}
            onHover={setHovered}
            onLeave={() => setHovered(null)}
          />
        </Earth>
      </Suspense>

      <Atmosphere />

      <CityTooltip city={hovered} />

      <CameraFlyer target={flyTo} onComplete={onFlyComplete} />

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
