"use client"

import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, PerspectiveCamera } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

function Ribbon() {
  const mesh = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (mesh.current) {
      mesh.current.rotation.x = Math.sin(t / 2) / 6
      mesh.current.rotation.y = t / 4
    }
  })
  return (
    <Float speed={1.4} rotationIntensity={0.5} floatIntensity={0.8}>
      <mesh ref={mesh} castShadow>
        <torusKnotGeometry args={[1.2, 0.35, 220, 32, 2, 5]} />
        <meshStandardMaterial color="#00D1FF" metalness={0.75} roughness={0.15} emissive="#012A33" emissiveIntensity={0.2} />
      </mesh>
    </Float>
  )
}

export default function ThreeScene() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas shadows gl={{ antialias: true }} dpr={[1, 2]}>
        <color attach="background" args={[0x05/255, 0x05/255, 0x05/255]} />
        <fog attach="fog" args={["#050505", 8, 18]} />
        <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={50} />
        <ambientLight intensity={0.3} />
        <directionalLight castShadow intensity={1.2} position={[5, 4, 4]} shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
        <hemisphereLight intensity={0.35} groundColor={new THREE.Color('#050505')} />
        <Ribbon />
        <Environment preset="studio" />
        <mesh rotation-x={-Math.PI / 2} position={[0, -2, 0]} receiveShadow>
          <planeGeometry args={[100, 100]} />
          <shadowMaterial transparent opacity={0.15} />
        </mesh>
      </Canvas>
      <div className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(600px 300px at 20% 10%, rgba(0, 209, 255, 0.20) 0%, rgba(0,0,0,0) 60%)' }} />
      <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-size opacity-[0.08]" />
    </div>
  )
}
