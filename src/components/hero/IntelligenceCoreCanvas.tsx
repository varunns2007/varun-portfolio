import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Html, Line } from '@react-three/drei'
import * as THREE from 'three'
import { IntelligenceCoreFallback } from './IntelligenceCoreFallback'

interface NodePoint {
  pos: [number, number, number]
  color: string
  label: string
}

const NEURAL_NODES: NodePoint[] = [
  { pos: [-1.85, 0.95, 0.45], color: '#8B5CF6', label: 'AGENTS' },
  { pos: [1.8, 1.05, -0.35], color: '#22D3EE', label: 'CLOUD' },
  { pos: [1.95, -0.9, 0.55], color: '#3B82F6', label: 'VISION' },
  { pos: [-1.7, -1.0, -0.45], color: '#34D399', label: 'EDGE' },
  { pos: [0.0, 1.95, 0.15], color: '#22D3EE', label: 'MEMORY' },
  { pos: [0.05, -1.9, -0.15], color: '#8B5CF6', label: 'VERIFY' },
  { pos: [-0.95, 0.15, 1.75], color: '#FB7185', label: 'IOT' },
  { pos: [1.05, -0.15, -1.7], color: '#14B8A6', label: 'GEO' },
]

function DataPulses({ nodes, paused }: { nodes: NodePoint[]; paused: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh | null>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const speeds = useMemo(() => nodes.map((_, i) => 0.35 + (i % 4) * 0.12), [nodes])

  useFrame(({ clock }) => {
    if (paused || !meshRef.current) return
    const t = clock.getElapsedTime()
    nodes.forEach((node, i) => {
      const progress = (t * speeds[i] + i * 0.23) % 1
      const wave = Math.sin(progress * Math.PI)
      dummy.position.set(
        node.pos[0] * progress,
        node.pos[1] * progress,
        node.pos[2] * progress,
      )
      const scale = 0.65 + wave * 0.65
      dummy.scale.setScalar(scale)
      dummy.updateMatrix()
      meshRef.current!.setMatrixAt(i, dummy.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, nodes.length]}>
      <sphereGeometry args={[0.045, 10, 10]} />
      <meshBasicMaterial color="#22D3EE" transparent opacity={0.9} />
    </instancedMesh>
  )
}

function CoreAssembly({ paused, pointer }: { paused: boolean; pointer: { x: number; y: number } }) {
  const rigRef = useRef<THREE.Group | null>(null)
  const ring1Ref = useRef<THREE.Mesh | null>(null)
  const ring2Ref = useRef<THREE.Mesh | null>(null)
  const coreRef = useRef<THREE.Mesh | null>(null)
  const { camera } = useThree()

  useFrame((_, delta) => {
    if (paused) return
    const dt = Math.min(delta, 0.05)

    if (rigRef.current) {
      rigRef.current.rotation.y += dt * 0.14
      const targetX = pointer.x * 0.28
      const targetY = pointer.y * 0.22
      rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetY, 0.05)
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX * 0.7, 0.05)
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY * 0.7, 0.05)
      camera.lookAt(0, 0, 0)
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= dt * 0.25
      coreRef.current.rotation.z += dt * 0.12
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * 0.18
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= dt * 0.14
    }
  })

  const edges = useMemo(() => {
    const list: Array<[THREE.Vector3, THREE.Vector3, string]> = []
    NEURAL_NODES.forEach((node) => {
      list.push([new THREE.Vector3(0, 0, 0), new THREE.Vector3(...node.pos), node.color])
    })
    for (let i = 0; i < NEURAL_NODES.length; i++) {
      const next = NEURAL_NODES[(i + 1) % NEURAL_NODES.length]
      list.push([
        new THREE.Vector3(...NEURAL_NODES[i].pos),
        new THREE.Vector3(...next.pos),
        '#8B5CF6',
      ])
    }
    return list
  }, [])

  return (
    <group ref={rigRef}>
      {/* Central Obsidian VN Core */}
      <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.35}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.76, 0]} />
          <meshStandardMaterial
            color="#10101A"
            metalness={0.82}
            roughness={0.22}
            emissive="#4C1D95"
            emissiveIntensity={0.45}
          />
        </mesh>

        {/* Wireframe outer geodesic cage */}
        <mesh scale={1.16}>
          <icosahedronGeometry args={[0.76, 1]} />
          <meshBasicMaterial color="#8B5CF6" wireframe transparent opacity={0.28} />
        </mesh>

        {/* Central crisp VN emblem */}
        <Html center distanceFactor={6} style={{ pointerEvents: 'none' }}>
          <div className="select-none rounded-lg border border-white/15 bg-[#050505]/75 px-2.5 py-1 font-display text-sm font-bold tracking-wider text-[#F5F5F7] backdrop-blur-md shadow-[0_0_24px_rgba(139,92,246,0.45)]">
            VN<span className="text-[#22D3EE]">.</span>
          </div>
        </Html>
      </Float>

      {/* Orbital precision rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 3.2, 0.35, 0]}>
        <torusGeometry args={[1.65, 0.011, 12, 96]} />
        <meshBasicMaterial color="#8B5CF6" transparent opacity={0.45} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[-Math.PI / 3.6, -0.45, 0.5]}>
        <torusGeometry args={[2.05, 0.009, 12, 96]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.38} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.35, 0.006, 8, 96]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.1} />
      </mesh>

      {/* Neural edges */}
      {edges.map(([start, end, color], idx) => (
        <Line
          key={idx}
          points={[start, end]}
          color={color}
          lineWidth={1}
          transparent
          opacity={idx < NEURAL_NODES.length ? 0.42 : 0.18}
        />
      ))}

      {/* Neural nodes */}
      {NEURAL_NODES.map((node, idx) => (
        <group key={idx} position={node.pos}>
          <mesh>
            <octahedronGeometry args={[0.095, 0]} />
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={0.85}
              roughness={0.2}
            />
          </mesh>
          <mesh scale={1.75}>
            <sphereGeometry args={[0.08, 12, 12]} />
            <meshBasicMaterial color={node.color} transparent opacity={0.14} />
          </mesh>
        </group>
      ))}

      {/* Animated data pulses along core connections */}
      <DataPulses nodes={NEURAL_NODES} paused={paused} />
    </group>
  )
}

export default function IntelligenceCoreCanvas() {
  const [paused, setPaused] = useState(false)
  const [webglFailed, setWebglFailed] = useState(false)
  const [pointer, setPointer] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (!document.hidden) {
          setPaused(!entries[0]?.isIntersecting)
        }
      },
      { threshold: 0.05 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  if (webglFailed) {
    return <IntelligenceCoreFallback />
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
        const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
        setPointer({ x: nx, y: ny })
      }}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
      className="relative h-full w-full overflow-hidden rounded-3xl border border-white/[0.08] bg-[#09090D]/75 shadow-obsidian"
    >
      {/* Atmospheric glow behind canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(139,92,246,0.16),transparent_58%),radial-gradient(circle_at_70%_65%,rgba(34,211,238,0.12),transparent_48%)]"
      />

      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', () => setWebglFailed(true))
        }}
      >
        <ambientLight intensity={0.45} />
        <pointLight position={[4, 4, 4]} intensity={2.1} color="#8B5CF6" />
        <pointLight position={[-4, -3, 3]} intensity={1.7} color="#22D3EE" />
        <pointLight position={[0, 3, -4]} intensity={1.1} color="#3B82F6" />
        <CoreAssembly paused={paused} pointer={pointer} />
      </Canvas>

      {/* Subtle engineering HUD framing */}
      <div className="pointer-events-none absolute left-5 top-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#71717A]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
        <span>INTERACTIVE 3D CORE // DRAG-FREE PARALLAX</span>
      </div>
      <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#71717A]">
        <span>NODES: 08 · RINGS: 03</span>
        <span className="text-[#22D3EE]">AGENTIC TOPOLOGY</span>
      </div>
    </div>
  )
}
