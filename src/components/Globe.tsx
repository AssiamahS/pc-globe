"use client";

import { OrbitControls, Stars } from "@react-three/drei";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import { AdditiveBlending, BackSide, type Mesh, TextureLoader } from "three";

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

function Earth() {
  const earthRef = useRef<Mesh>(null!);
  const cloudsRef = useRef<Mesh>(null!);

  const [day, normal, specular, clouds] = useLoader(TextureLoader, [
    TEX.day,
    TEX.normal,
    TEX.specular,
    TEX.clouds,
  ]);

  // Slow auto-rotation. Earth spins ~24h irl; this is "nice for a viz" speed.
  useFrame((_, dt) => {
    earthRef.current.rotation.y += dt * 0.06;
    cloudsRef.current.rotation.y += dt * 0.085;
  });

  return (
    <group>
      {/* Earth surface */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[1, 96, 96]} />
        <meshPhongMaterial
          map={day}
          normalMap={normal}
          specularMap={specular}
          shininess={6}
        />
      </mesh>

      {/* Cloud layer (slightly larger sphere, transparent) */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[1.005, 96, 96]} />
        <meshPhongMaterial map={clouds} transparent opacity={0.4} />
      </mesh>

      {/* Atmospheric Fresnel rim glow */}
      <Atmosphere />
    </group>
  );
}

/**
 * Cheap-and-good atmosphere effect: a back-side sphere with a Fresnel
 * shader that brightens at the edges. Same trick TerraBit / globe.gl /
 * every Three.js tutorial uses.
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

export default function Globe() {
  return (
    <Canvas
      camera={{ position: [0, 0, 3], fov: 45 }}
      gl={{ antialias: true }}
      dpr={[1, 2]}
    >
      <color attach="background" args={["#000010"]} />

      {/* Soft fill + a directional sun */}
      <ambientLight intensity={0.18} />
      <directionalLight position={[5, 3, 5]} intensity={1.6} />

      <Suspense fallback={null}>
        <Earth />
      </Suspense>

      {/* Starfield background */}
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
        minDistance={1.5}
        maxDistance={6}
        rotateSpeed={0.4}
        zoomSpeed={0.6}
        enableDamping
        dampingFactor={0.08}
      />
    </Canvas>
  );
}
