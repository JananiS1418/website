import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { Center, Decal, useGLTF, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { TEXTURES } from '../../utils/textureUrls'
import { BALL_LEATHER_COLORS, SEAM_STITCH_COLORS, getColorHex } from '../../utils/colors'
import { makeBallLogoTexture } from './decalTextures'
import { CRICKET_BALL_GLB } from './glbPaths'

useGLTF.preload(CRICKET_BALL_GLB)

function useBallParts(scene) {
  return useMemo(() => {
    const root = scene.clone(true)
    root.updateMatrixWorld(true)
    let sphere
    let seam
    root.traverse((o) => {
      if (!o.isMesh) return
      if (/^Sphere_/i.test(o.name)) sphere = o
      if (/^Cylinder/i.test(o.name)) seam = o
    })
    if (!sphere || !seam) {
      throw new Error('cricket_ball.glb must contain a Sphere and Cylinder mesh (seam).')
    }
    const part = (m) => ({
      geometry: m.geometry,
      position: m.position.clone(),
      quaternion: m.quaternion.clone(),
      scale: m.scale.clone(),
    })
    return { sphere: part(sphere), seam: part(seam) }
  }, [scene])
}

export default function CricketBallModel({ ball }) {
  const gltf = useGLTF(CRICKET_BALL_GLB)
  const { sphere, seam } = useBallParts(gltf.scene)

  const [leatherNormal, leatherRough, whiteNormal, whiteRough] = useTexture([
    TEXTURES.leatherRed03.normal,
    TEXTURES.leatherRed03.rough,
    TEXTURES.leatherWhite.normal,
    TEXTURES.leatherWhite.rough,
  ])

  useLayoutEffect(() => {
    for (const t of [leatherNormal, leatherRough, whiteNormal, whiteRough]) {
      if (t?.isTexture) t.anisotropy = 8
    }
  }, [leatherNormal, leatherRough, whiteNormal, whiteRough])

  const leatherHex = getColorHex(BALL_LEATHER_COLORS, ball.leather.colorId)
  const seamHex = getColorHex(SEAM_STITCH_COLORS, ball.seam.stitchColorId)
  const gloss = ball.finish === 'gloss'
  const leatherUpgraded = ball.leather.quality === 'premium'
  const pronounced = ball.seam.style === 'pronounced'

  const leatherMat = useRef(
    new THREE.MeshStandardMaterial({
      metalness: 0.03,
      color: new THREE.Color(leatherHex),
    }),
  )
  const seamMat = useRef(new THREE.MeshStandardMaterial({ metalness: 0, roughness: 0.52 }))

  useLayoutEffect(() => {
    const m = leatherMat.current
    const white = ball.leather.colorId === 'white'
    m.color.set(leatherHex)
    m.normalMap = white ? whiteNormal : leatherNormal
    m.roughnessMap = white ? whiteRough : leatherRough
    m.roughness = gloss ? 0.24 : leatherUpgraded ? 0.55 : 0.7
    m.metalness = gloss ? 0.06 : 0.03
    m.envMapIntensity = gloss ? 1.05 : 0.48
    m.needsUpdate = true
  }, [
    ball.leather.colorId,
    ball.leather.quality,
    ball.finish,
    leatherHex,
    leatherNormal,
    leatherRough,
    whiteNormal,
    whiteRough,
    gloss,
    leatherUpgraded,
  ])

  useLayoutEffect(() => {
    const m = seamMat.current
    m.color.set(seamHex)
    m.roughness = pronounced ? 0.42 : 0.58
    m.needsUpdate = true
  }, [seamHex, pronounced])

  useEffect(() => {
    return () => {
      leatherMat.current.dispose()
      seamMat.current.dispose()
    }
  }, [])

  const logoMap = useMemo(
    () =>
      makeBallLogoTexture({
        style: ball.logo?.style ?? 'stamp',
        color: getColorHex(SEAM_STITCH_COLORS, ball.logo?.colorId ?? 'ivory'),
      }),
    [ball.logo?.style, ball.logo?.colorId],
  )

  const seamScale = pronounced ? 1.08 : 1
  const qPerp = useMemo(() => {
    const q = seam.quaternion.clone().multiply(
      new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2),
    )
    return q
  }, [seam.quaternion])

  const scaleA = useMemo(() => seam.scale.clone().multiplyScalar(seamScale), [seam.scale, seamScale])
  const scaleB = useMemo(() => seam.scale.clone().multiplyScalar(seamScale), [seam.scale, seamScale])

  const logo = ball.logo ?? {}

  return (
    <Center position={[0, 0.02, 0]}>
      <group rotation={[0.2, -0.45, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={sphere.geometry}
          position={sphere.position}
          quaternion={sphere.quaternion}
          scale={sphere.scale}
        >
          <primitive object={leatherMat.current} attach="material" />
          {logo?.enabled && (
            <Decal
              position={logo.position ?? [0, 0.1, 0.36]}
              rotation={logo.rotation ?? [0, 0, 0]}
              scale={logo.scale ?? 0.18}
              map={logoMap}
              depthTest
            />
          )}
        </mesh>

        <mesh
          castShadow
          receiveShadow
          geometry={seam.geometry}
          position={seam.position}
          quaternion={seam.quaternion}
          scale={scaleA}
        >
          <primitive object={seamMat.current} attach="material" />
        </mesh>
        <mesh
          castShadow
          receiveShadow
          geometry={seam.geometry}
          position={seam.position}
          quaternion={qPerp}
          scale={scaleB}
        >
          <primitive object={seamMat.current} attach="material" />
        </mesh>
      </group>
    </Center>
  )
}
