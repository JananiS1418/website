import { Suspense, useMemo, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls, useGLTF, useTexture } from '@react-three/drei'
import * as THREE from 'three'

const withBase = (path) => {
  const b = import.meta.env.BASE_URL || '/'
  const root = b.endsWith('/') ? b : `${b}/`
  return `${root}${path.replace(/^\//, '')}`
}
const BAT_URL = withBase('assets/cricket_bat.glb')
const WOOD_URL = withBase('assets/textures/wood.jpg')
const WOOD_NORMAL_URL = withBase('assets/textures/wood-normal.jpg')

async function assetExists(url) {
  try {
    const head = await fetch(url, { method: 'HEAD' })
    if (head.ok) return true
    const get = await fetch(url, { method: 'GET' })
    return get.ok
  } catch {
    return false
  }
}

function BatScene() {
  const gltf = useGLTF(BAT_URL)
  const [woodMap, woodNormalMap] = useTexture([WOOD_URL, WOOD_NORMAL_URL])

  const scene = useMemo(() => {
    woodMap.colorSpace = THREE.SRGBColorSpace
    woodMap.wrapS = THREE.RepeatWrapping
    woodMap.wrapT = THREE.RepeatWrapping
    woodMap.needsUpdate = true

    woodNormalMap.wrapS = THREE.RepeatWrapping
    woodNormalMap.wrapT = THREE.RepeatWrapping
    woodNormalMap.needsUpdate = true

    const root = gltf.scene.clone(true)
    root.traverse((obj) => {
      if (!obj.isMesh) return
      obj.castShadow = true
      obj.receiveShadow = true
      obj.material = new THREE.MeshStandardMaterial({
        map: woodMap,
        normalMap: woodNormalMap,
        roughness: 0.5,
        metalness: 0.1,
        envMapIntensity: 1.15,
      })
    })
    return root
  }, [gltf.scene, woodMap, woodNormalMap])

  return (
    <>
      <ambientLight intensity={0.22} />
      <directionalLight
        castShadow
        position={[4, 6, 3]}
        intensity={0.85}
        shadow-mapSize={[2048, 2048]}
      />
      <Environment preset="studio" />
      <group rotation={[0, 0.38, 0]} position={[0, -0.15, 0]}>
        <primitive object={scene} scale={1.1} />
      </group>
      <OrbitControls enableRotate enableZoom enablePan={false} makeDefault />
    </>
  )
}

useGLTF.preload(BAT_URL)

export default function BatModel() {
  const [assetsOk, setAssetsOk] = useState(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const [bat, wood, norm] = await Promise.all([
        assetExists(BAT_URL),
        assetExists(WOOD_URL),
        assetExists(WOOD_NORMAL_URL),
      ])
      if (!cancelled) setAssetsOk(bat && wood && norm)
    })()
    return () => {
      cancelled = true
    }
  }, [])

  if (assetsOk === false) {
    return (
      <div className="flex h-[min(72vh,640px)] min-h-[420px] w-full items-center justify-center rounded-2xl border border-stone-200 bg-stone-50 text-sm text-stone-700">
        GLB model missing
      </div>
    )
  }

  if (assetsOk === null) {
    return (
      <div className="h-[min(72vh,640px)] w-full min-h-[420px] rounded-2xl border border-stone-200 bg-[#f0efed]" />
    )
  }

  return (
    <div className="h-[min(72vh,640px)] w-full min-h-[420px] overflow-hidden rounded-2xl border border-stone-200 bg-[#f0efed]">
      <Canvas
        shadows="percentage"
        dpr={[1, 2]}
        camera={{
          fov: 35,
          position: [1.85, 1.05, 2.45],
          near: 0.05,
          far: 80,
        }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
      >
        <color attach="background" args={['#ebeae8']} />
        <Suspense fallback={null}>
          <BatScene />
        </Suspense>
      </Canvas>
    </div>
  )
}
