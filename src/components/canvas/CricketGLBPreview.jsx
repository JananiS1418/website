import { useEffect, useMemo, useRef, useState } from 'react'
import { Center, Decal, useGLTF, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { CRICKET_BALL_GLB, CRICKET_BAT_GLB, CRICKET_TEXTURES } from './glbPaths'
import { BAT_HANDLE_GRIP_COLORS, BALL_LEATHER_COLORS, SEAM_STITCH_COLORS, getColorHex } from '../../utils/colors'

useGLTF.preload(CRICKET_BAT_GLB)
useGLTF.preload(CRICKET_BALL_GLB)

function BatPreview({ stickerId, finishId, gripColor, gripDesign, stickerBottom }) {
  const [decalMesh, setDecalMesh] = useState(null)
  const bat = useGLTF(CRICKET_BAT_GLB)
  
  const [woodMap, woodNormalMap, gripMap, sticker1Map, sticker2Map] = useTexture([
    CRICKET_TEXTURES.wood,
    CRICKET_TEXTURES.woodNormal,
    CRICKET_TEXTURES.grip,
    CRICKET_TEXTURES.sticker1,
    CRICKET_TEXTURES.sticker2,
  ])

  const stickerMap = stickerId === 'sticker2' ? sticker2Map : sticker1Map
  const bottomStickerMap = stickerBottom === 'sticker2' ? sticker2Map : sticker1Map
  const isGloss = finishId === 'pro-polish'
  const gripHex = getColorHex(BAT_HANDLE_GRIP_COLORS, gripColor)

  const scene = useMemo(() => {
    const root = bat.scene.clone(true)
    let firstMesh = null

    const markSRGB = (tex) => {
      if (!tex) return
      tex.colorSpace = THREE.SRGBColorSpace
      tex.wrapS = THREE.RepeatWrapping
      tex.wrapT = THREE.RepeatWrapping
      tex.needsUpdate = true
    }
    const markLinear = (tex) => {
      if (!tex) return
      tex.wrapS = THREE.RepeatWrapping
      tex.wrapT = THREE.RepeatWrapping
      tex.needsUpdate = true
    }

    markSRGB(woodMap)
    markLinear(woodNormalMap)
    markSRGB(gripMap)
    markSRGB(stickerMap)

    root.traverse((o) => {
      if (o.isMesh) {
        if (!firstMesh) firstMesh = o
        o.castShadow = true
        o.receiveShadow = true
        const lowerName = `${o.name ?? ''}`.toLowerCase()
        const isGripMesh = lowerName.includes('grip') || lowerName.includes('handle')
        const baseMap = isGripMesh ? gripMap : woodMap
        const normalMap = woodNormalMap
        
        const materialOpts = {
          map: baseMap,
          normalMap,
          roughness: isGloss ? 0.22 : 0.65,
          metalness: isGloss ? 0.12 : 0.05,
          envMapIntensity: isGloss ? 1.25 : 0.8,
          side: THREE.DoubleSide
        }
        
        if (isGripMesh) {
          materialOpts.color = new THREE.Color(gripHex)
          if (gripDesign === 'premium') {
            materialOpts.roughness = 0.4
            materialOpts.metalness = 0.15
          }
        } else {
          materialOpts.color = new THREE.Color('#ffffff')
        }
        
        o.material = new THREE.MeshStandardMaterial(materialOpts)
      }
    })

    // Log bounding box to help debug scale
    const box = new THREE.Box3().setFromObject(root)
    const size = new THREE.Vector3()
    box.getSize(size)
    console.log('Bat Model Size:', size)

    return { root, firstMesh }
  }, [bat.scene, woodMap, woodNormalMap, gripMap, stickerMap, isGloss])

  useEffect(() => {
    if (scene.firstMesh) {
      setDecalMesh(scene.firstMesh)
    }
  }, [scene.firstMesh])

  const scale = 1.0
  const y = 0

  return (
    <Center position={[0, y, 0]}>
      <group scale={scale} rotation={[0, 0.45, 0]}>
        <primitive object={scene.root} />
        {decalMesh && (
          <>
            <Decal
              mesh={{ current: decalMesh }}
              position={[0.16, 0.38, 0.05]}
              rotation={[0, 0.12, 0]}
              scale={[0.22, 0.34, 0.34]}
              map={stickerMap}
              polygonOffset
              polygonOffsetFactor={-1}
              depthTest
            />
            {stickerBottom !== 'none' && (
              <Decal
                mesh={{ current: decalMesh }}
                position={[0.13, -0.4, 0.06]}
                rotation={[0, 0.1, 0]}
                scale={[0.18, 0.28, 0.28]}
                map={bottomStickerMap}
                polygonOffset
                polygonOffsetFactor={-1}
                depthTest
              />
            )}
          </>
        )}
      </group>
    </Center>
  )
}

function BallPreview({ stickerId, finishId, ballColor, seamColor }) {
  const [decalMesh, setDecalMesh] = useState(null)
  const ball = useGLTF(CRICKET_BALL_GLB)
  const [leatherMap, leatherNormalMap, sticker1Map, sticker2Map] = useTexture([
    CRICKET_TEXTURES.leather,
    CRICKET_TEXTURES.leatherNormal,
    CRICKET_TEXTURES.sticker1,
    CRICKET_TEXTURES.sticker2,
  ])

  const stickerMap = stickerId === 'sticker2' ? sticker2Map : sticker1Map
  const isGloss = finishId === 'pro-polish'
  const leatherHex = getColorHex(BALL_LEATHER_COLORS, ballColor)
  const seamHex = getColorHex(SEAM_STITCH_COLORS, seamColor)

  const scene = useMemo(() => {
    const root = ball.scene.clone(true)
    let firstMesh = null

    const markSRGB = (tex) => {
      if (!tex) return
      tex.colorSpace = THREE.SRGBColorSpace
      tex.wrapS = THREE.RepeatWrapping
      tex.wrapT = THREE.RepeatWrapping
      tex.needsUpdate = true
    }
    const markLinear = (tex) => {
      if (!tex) return
      tex.wrapS = THREE.RepeatWrapping
      tex.wrapT = THREE.RepeatWrapping
      tex.needsUpdate = true
    }

    markSRGB(leatherMap)
    markLinear(leatherNormalMap)
    markSRGB(stickerMap)

    root.traverse((o) => {
      if (o.isMesh) {
        if (!firstMesh) firstMesh = o
        o.castShadow = true
        o.receiveShadow = true
        
        const lowerName = `${o.name ?? ''}`.toLowerCase()
        const isSeam = lowerName.includes('seam') || lowerName.includes('stitch')
        
        const mat = new THREE.MeshStandardMaterial({
          normalMap: leatherNormalMap,
          roughness: isGloss ? 0.28 : 0.78,
          metalness: isGloss ? 0.08 : 0.03,
          envMapIntensity: isGloss ? 1.2 : 0.6,
          side: THREE.DoubleSide
        })
        
        mat.color = new THREE.Color(isSeam ? seamHex : leatherHex)
        o.material = mat
      }
    })

    // Log bounding box to help debug scale
    const box = new THREE.Box3().setFromObject(root)
    const size = new THREE.Vector3()
    box.getSize(size)
    console.log('Ball Model Size:', size)

    return { root, firstMesh }
  }, [ball.scene, leatherMap, leatherNormalMap, stickerMap, isGloss, leatherHex, seamHex])

  useEffect(() => {
    if (scene.firstMesh) {
      setDecalMesh(scene.firstMesh)
    }
  }, [scene.firstMesh])

  const scale = 1.0
  const y = 0

  return (
    <Center position={[0, y, 0]}>
      <group scale={scale} rotation={[0, 0.45, 0]}>
        <primitive object={scene.root} />
        {decalMesh && (
          <Decal
            mesh={{ current: decalMesh }}
            position={[0.05, 0.1, 0.13]}
            rotation={[0.1, 0.35, 0]}
            scale={[0.16, 0.16, 0.16]}
            map={stickerMap}
            polygonOffset
            polygonOffsetFactor={-1}
            depthTest
          />
        )}
      </group>
    </Center>
  )
}

export default function CricketGLBPreview({ item, stickerId, finishId, gripColor, gripDesign, stickerBottom, ballColor, seamColor }) {
  return item === 'ball' ? (
    <BallPreview stickerId={stickerId} finishId={finishId} ballColor={ballColor} seamColor={seamColor} />
  ) : (
    <BatPreview 
      stickerId={stickerId} 
      finishId={finishId} 
      gripColor={gripColor} 
      gripDesign={gripDesign} 
      stickerBottom={stickerBottom} 
    />
  )
}
