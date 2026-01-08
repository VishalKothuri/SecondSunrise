"use client"

import React, { useRef, useState, useMemo, Suspense, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useGLTF, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

const GLB_URL = 'https://static.wixstatic.com/3d/6e04c9_7f415eb1c8284fada293ac88827b15c9.glb'
const TRAIL_MAX = 40
const ISSUES = ["Anxiety", "Depression", "ADHD", "PTSD", "Stress", "Insomnia", "Burnout", "Bipolar"]
const NEON_COLORS = [0xFF0055, 0x00FF66, 0x3366FF, 0xFFFF00]

const vertexShader = `
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  void main() {
      vNormal = normalize(normalMatrix * normal);
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
  }
`

const fragmentShader = `
  uniform vec3 uMousePos;
  uniform vec3 uMouseDir;
  uniform float uRadius;
  uniform float uReveal;
  uniform float uTime;
  uniform vec3 uColor;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  float hash(vec3 p) {
      p = fract(p * 0.3183099 + 0.1);
      p *= 17.0;
      return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  void main() {
      vec3 lineDir = normalize(uMouseDir);
      vec3 v = vWorldPos - uMousePos;
      float d = length(v - dot(v, lineDir) * lineDir);
      float noise = hash(vWorldPos * 10.0 + uTime) * 0.3;
      if (d < (uRadius * uReveal) + noise) discard;
      vec3 lightDir = normalize(vec3(5.0, 10.0, 7.0));
      float diff = max(dot(vNormal, lightDir), 0.4);
      gl_FragColor = vec4(uColor * diff, 1.0);
  }
`

function Orbiter({ index, name, color, setHoveredIssue }: { index: number, name: string, color: number, setHoveredIssue: (name: string | null) => void }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const trailRef = useRef<THREE.Points>(null)
  const history = useRef<THREE.Vector3[]>([])
  
  const orbData = useMemo(() => {
    const axis = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize()
    return {
      axis,
      radius: 1.8 + Math.random() * 1.2,
      angle: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.012
    }
  }, [])

  const trailPositions = useMemo(() => new Float32Array(TRAIL_MAX * 3), [])

  useFrame(() => {
    if (!meshRef.current || !trailRef.current) return

    orbData.angle += orbData.speed
    const q = new THREE.Quaternion().setFromAxisAngle(orbData.axis, orbData.angle)
    const pos = new THREE.Vector3(orbData.radius, 0, 0).applyQuaternion(q)
    meshRef.current.position.copy(pos)

    const worldPos = meshRef.current.getWorldPosition(new THREE.Vector3())
    history.current.push(worldPos)
    if (history.current.length > TRAIL_MAX) history.current.shift()

    const pa = trailRef.current.geometry.attributes.position.array as Float32Array
    for (let i = 0; i < history.current.length; i++) {
      pa[i * 3] = history.current[i].x
      pa[i * 3 + 1] = history.current[i].y
      pa[i * 3 + 2] = history.current[i].z
    }
    trailRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <group>
      <mesh 
        ref={meshRef} 
        onPointerOver={() => setHoveredIssue(name)}
        onPointerOut={() => setHoveredIssue(null)}
      >
        <sphereGeometry args={[0.22, 32, 32]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={5} />
      </mesh>
        <points ref={trailRef}>
          <bufferGeometry>
            <bufferAttribute 
              attach="attributes-position" 
              args={[trailPositions, 3]}
              count={TRAIL_MAX}
            />
          </bufferGeometry>
        <pointsMaterial 
          color={color} 
          size={0.12} 
          transparent 
          opacity={0.6} 
          blending={THREE.AdditiveBlending} 
        />
      </points>
    </group>
  )
}

function BrainModel({ isInside, setLabel }: { isInside: boolean, setLabel: (s: string | null) => void }) {
  const { scene: gltfScene } = useGLTF(GLB_URL)
  const groupRef = useRef<THREE.Group>(null)
  const pinkMatRef = useRef<THREE.ShaderMaterial>(null)
  const raycaster = useRef(new THREE.Raycaster())
  const { camera, mouse } = useThree()
  
  const [hoverState, setHoverState] = useState(0)
  const [currentReveal, setCurrentReveal] = useState(0)
  const [hoveredIssue, setHoveredIssue] = useState<string | null>(null)

  const uniforms = useMemo(() => ({
    uMousePos: { value: new THREE.Vector3(0, 0, 0) },
    uMouseDir: { value: new THREE.Vector3(0, 0, -1) },
    uRadius: { value: 2.3 },
    uReveal: { value: 0.0 },
    uTime: { value: 0 },
    uColor: { value: new THREE.Color(0xffb6c1) }
  }), [])

  const greyCore = useMemo(() => {
    const clone = gltfScene.clone(true)
    clone.traverse(c => {
      if ((c as THREE.Mesh).isMesh) {
        const mesh = c as THREE.Mesh
        mesh.geometry.center()
        mesh.material = new THREE.MeshStandardMaterial({ color: 0x333333 })
      }
    })
    return clone
  }, [gltfScene])

  const pinkShell = useMemo(() => {
    const clone = gltfScene.clone(true)
    clone.traverse(c => {
      if ((c as THREE.Mesh).isMesh) {
        const mesh = c as THREE.Mesh
        mesh.geometry.center()
        mesh.material = new THREE.ShaderMaterial({
          vertexShader,
          fragmentShader,
          uniforms,
          side: THREE.DoubleSide,
          transparent: true
        })
        pinkMatRef.current = mesh.material as THREE.ShaderMaterial
      }
    })
    return clone
  }, [gltfScene, uniforms])

  useFrame((state) => {
    if (!groupRef.current) return
    const time = state.clock.getElapsedTime()
    uniforms.uTime.value = time

    const targetReveal = isInside ? 1.0 : 0.0
    const nextReveal = currentReveal + (targetReveal - currentReveal) * 0.1
    setCurrentReveal(nextReveal)
    uniforms.uReveal.value = nextReveal

    if (nextReveal > 0.01) {
      raycaster.current.setFromCamera(mouse, camera)
      uniforms.uMousePos.value.lerp(raycaster.current.ray.origin, 0.15)
      uniforms.uMouseDir.value.lerp(raycaster.current.ray.direction, 0.15)
    }

    const targetHoverState = isInside ? 1.0 : 0.0
    const nextHoverState = hoverState + (targetHoverState - hoverState) * 0.04
    setHoverState(nextHoverState)

    const swayX = Math.sin(time * 1.2) * (0.15 * nextHoverState)
    const breathe = Math.sin(time * 0.8) * 0.1

    groupRef.current.position.x = swayX
    groupRef.current.position.y = breathe + (nextHoverState * 0.2)
    groupRef.current.rotation.z = swayX * 0.05
    groupRef.current.rotation.y += 0.0015

    if (hoveredIssue && nextReveal > 0.5) {
      setLabel(hoveredIssue)
    } else {
      setLabel(null)
    }
  })

  return (
    <group ref={groupRef} scale={[12, 12, 12]}>
      {/* Grey Core */}
      <primitive object={greyCore} scale={[0.4, 0.4, 0.4]} />
      
      {/* Pink Shell */}
      <primitive object={pinkShell} scale={[1.05, 1.05, 1.05]} />

      {/* Orbiters */}
      {ISSUES.map((name, i) => (
        <Orbiter 
          key={name} 
          index={i} 
          name={name} 
          color={NEON_COLORS[i % NEON_COLORS.length]} 
          setHoveredIssue={setHoveredIssue}
        />
      ))}
    </group>
  )
}

export default function InteractiveBrain() {
  const [mounted, setMounted] = useState(false)
  const [isInside, setIsInside] = useState(false)
  const [label, setLabel] = useState<string | null>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    setMounted(true)
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
      const threshold = 0.06
      const xPerc = e.clientX / window.innerWidth
      const yPerc = e.clientY / window.innerHeight
      if (xPerc < threshold || xPerc > (1 - threshold) || yPerc < threshold || yPerc > (1 - threshold)) {
        setIsInside(false)
      } else {
        setIsInside(true)
      }
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  if (!mounted) return <div className="w-full h-[600px] bg-muted/10 rounded-[3rem]" />

  return (
    <div 
      className="w-full h-[600px] relative cursor-grab active:cursor-grabbing bg-gradient-to-br from-primary/10 via-background to-secondary/10 rounded-[3rem] overflow-hidden border border-foreground/10"
      onMouseEnter={() => setIsInside(true)}
      onMouseLeave={() => setIsInside(false)}
    >
      {/* Custom Label */}
      {label && (
        <div 
          className="fixed pointer-events-none px-4 py-2 bg-white/90 backdrop-blur-sm text-black rounded-full font-bold text-sm shadow-xl z-[10000] transition-opacity duration-300 uppercase tracking-widest"
          style={{ 
            left: mousePos.x + 20, 
            top: mousePos.y + 20,
            opacity: label ? 1 : 0
          }}
        >
          {label}
        </div>
      )}

      <div className="absolute top-8 left-8 z-10 max-w-xs pointer-events-none">
        <h3 className="text-4xl font-bold font-serif mb-2 text-foreground">The Neural Web</h3>
        <p className="text-sm text-muted-foreground">Interact with the nodes to explore mental health pathways.</p>
      </div>

      <Suspense fallback={<div className="w-full h-full flex items-center justify-center">Loading Neural Map...</div>}>
        <Canvas dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
          <PerspectiveCamera makeDefault position={[0, 0, 18]} fov={45} />
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 10, 7]} intensity={1.2} />
          <BrainModel isInside={isInside} setLabel={setLabel} />
        </Canvas>
      </Suspense>
      
      <div className="absolute bottom-8 left-8 right-8 flex flex-wrap justify-center gap-6 text-[10px] uppercase tracking-widest font-black pointer-events-none bg-background/50 backdrop-blur-md py-4 px-8 rounded-2xl border border-foreground/5">
        {ISSUES.map((issue, i) => (
          <div key={issue} className="flex items-center gap-2">
            <div 
              className="w-2.5 h-2.5 rounded-full" 
              style={{ backgroundColor: `#${NEON_COLORS[i % NEON_COLORS.length].toString(16).padStart(6, '0')}` }} 
            /> 
            {issue}
          </div>
        ))}
      </div>
    </div>
  )
}
