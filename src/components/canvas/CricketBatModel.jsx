import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { Center, Decal, Text, useGLTF, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { TEXTURES } from '../../utils/textureUrls'
import {
  BAT_HANDLE_GRIP_COLORS,
  STICKER_COLOR_PALETTE,
  getColorHex,
} from '../../utils/colors'
import { makeStickerCanvasTexture } from './decalTextures'
import { CRICKET_BAT_GLB } from './glbPaths'

useGLTF.preload(CRICKET_BAT_GLB)

function tintFromSticker(id) {
  return (
    STICKER_COLOR_PALETTE.find((c) => c.id === id)?.hex ??
    STICKER_COLOR_PALETTE[0].hex
  )
}

function useMeshParts(scene) {
  return useMemo(() => {
    const root = scene.clone(true)
    root.updateMatrixWorld(true)
    let blade
    let grip
    root.traverse((o) => {
      if (!o.isMesh) return
      if (/^Bat_/i.test(o.name)) blade = o
      if (/Handel/i.test(o.name)) grip = o
    })
    if (!blade || !grip) {
      throw new Error(
        'cricket_bat.glb must contain meshes named like "Bat_…" and "Handel_…" (handle).',
      )
    }
    const part = (m) => ({
      geometry: m.geometry,
      position: m.position.clone(),
      quaternion: m.quaternion.clone(),
      scale: m.scale.clone(),
    })
    return { blade: part(blade), grip: part(grip) }
  }, [scene])
}

export default function CricketBatModel({ bat }) {
  const gltf = useGLTF(CRICKET_BAT_GLB)
  const { blade, grip } = useMeshParts(gltf.scene)

  const [
    woodDiff,
    woodNormal,
    woodRough,
    willowDiff,
    willowNormal,
    willowRough,
    gripDiff,
    gripNormal,
    gripRough,
    premiumGripDiff,
    premiumGripNormal,
    premiumGripRough,
  ] = useTexture([
    TEXTURES.roughWood.diff,
    TEXTURES.roughWood.normal,
    TEXTURES.roughWood.rough,
    TEXTURES.willow.diff,
    TEXTURES.willow.normal,
    TEXTURES.willow.rough,
    TEXTURES.rubber.diff,
    TEXTURES.rubber.normal,
    TEXTURES.rubber.rough,
    TEXTURES.premiumRubber.diff,
    TEXTURES.premiumRubber.normal,
    TEXTURES.premiumRubber.rough,
  ])

  const maps = useMemo(() => {
    for (const t of [
      woodDiff,
      woodNormal,
      woodRough,
      willowDiff,
      willowNormal,
      willowRough,
      gripDiff,
      gripNormal,
      gripRough,
      premiumGripDiff,
      premiumGripNormal,
      premiumGripRough,
    ]) {
      if (t?.isTexture) {
        t.anisotropy = 8
        if (t === woodDiff || t === willowDiff || t === gripDiff || t === premiumGripDiff) {
          t.colorSpace = THREE.SRGBColorSpace
        }
      }
    }
    return {
      blade:
        bat.blade.wood === 'premium'
          ? { map: willowDiff, normalMap: willowNormal, roughnessMap: willowRough }
          : { map: woodDiff, normalMap: woodNormal, roughnessMap: woodRough },
      grip:
        bat.grip.type === 'premium'
          ? {
              map: premiumGripDiff,
              normalMap: premiumGripNormal,
              roughnessMap: premiumGripRough,
            }
          : { map: gripDiff, normalMap: gripNormal, roughnessMap: gripRough },
    }
  }, [
    bat.blade.wood,
    bat.grip.type,
    woodDiff,
    woodNormal,
    woodRough,
    willowDiff,
    willowNormal,
    willowRough,
    gripDiff,
    gripNormal,
    gripRough,
    premiumGripDiff,
    premiumGripNormal,
    premiumGripRough,
  ])

  const bladeMat = useRef(
    new THREE.MeshStandardMaterial({ metalness: 0.06, envMapIntensity: 0.55 }),
  )
  const gripMat = useRef(
    new THREE.MeshStandardMaterial({ metalness: 0.04, envMapIntensity: 0.6 }),
  )

  useLayoutEffect(() => {
    const m = bladeMat.current
    const gloss = bat.finish === 'gloss'
    m.map = maps.blade.map
    m.normalMap = maps.blade.normalMap
    m.roughnessMap = maps.blade.roughnessMap
    m.roughness = gloss ? 0.22 : 0.78
    m.metalness = gloss ? 0.08 : 0.05
    m.envMapIntensity = gloss ? 1.05 : 0.42
    m.needsUpdate = true
  }, [maps.blade, bat.finish])

  useLayoutEffect(() => {
    const m = gripMat.current
    const g = maps.grip
    const gripHex = getColorHex(BAT_HANDLE_GRIP_COLORS, bat.grip.colorId)
    m.map = g.map
    m.normalMap = g.normalMap
    m.roughnessMap = g.roughnessMap
    m.color.set(gripHex)
    m.roughness = bat.grip.type === 'premium' ? 0.48 : 0.72
    m.envMapIntensity = 0.55
    m.needsUpdate = true
  }, [maps.grip, bat.grip.colorId, bat.grip.type])

  useEffect(() => {
    return () => {
      bladeMat.current.dispose()
      gripMat.current.dispose()
    }
  }, [])

  const frontStickerMap = useMemo(
    () =>
      makeStickerCanvasTexture({
        style: bat.sticker.style,
        primary: tintFromSticker(bat.sticker.primaryColorId),
        secondary: tintFromSticker(bat.sticker.secondaryColorId),
        text: 'FRONT',
      }),
    [bat.sticker.style, bat.sticker.primaryColorId, bat.sticker.secondaryColorId],
  )

  const bottomStickerMap = useMemo(
    () =>
      makeStickerCanvasTexture({
        style: bat.sticker.style,
        primary: tintFromSticker(bat.sticker.secondaryColorId),
        secondary: tintFromSticker(bat.sticker.primaryColorId),
        text: 'EDGE',
      }),
    [bat.sticker.style, bat.sticker.primaryColorId, bat.sticker.secondaryColorId],
  )

  const backStickerMap = useMemo(
    () =>
      makeStickerCanvasTexture({
        style: bat.sticker.style,
        primary: tintFromSticker(bat.sticker.secondaryColorId),
        secondary: tintFromSticker(bat.sticker.primaryColorId),
        text: 'BACK',
      }),
    [bat.sticker.style, bat.sticker.primaryColorId, bat.sticker.secondaryColorId],
  )

  const front = bat.sticker?.front ?? {}
  const bottom = bat.sticker?.bottom ?? {}
  const back = bat.sticker?.back ?? {}

  const textY =
    (bat.text.position === 'top' ? 0.42 : 0.22) + (bat.text.offsetY ?? 0)

  return (
    <Center position={[0, -0.05, 0]}>
      <group rotation={[0, 0.35, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={blade.geometry}
          position={blade.position}
          quaternion={blade.quaternion}
          scale={blade.scale}
        >
          <primitive object={bladeMat.current} attach="material" />
          {bat.sticker.layers.front && (
            <Decal
              position={front.position ?? [0, 0.35, 0.05]}
              rotation={front.rotation ?? [0, 0, 0]}
              scale={front.scale ?? 0.26}
              map={frontStickerMap}
              depthTest
            />
          )}
          {bat.sticker.layers.bottom && (
            <Decal
              position={bottom.position ?? [0, -0.05, 0.05]}
              rotation={bottom.rotation ?? [0, 0, 0]}
              scale={bottom.scale ?? 0.2}
              map={bottomStickerMap}
              depthTest
            />
          )}
          {bat.sticker.layers.back && (
            <Decal
              position={back.position ?? [0, 0.35, -0.05]}
              rotation={back.rotation ?? [0, Math.PI, 0]}
              scale={back.scale ?? 0.26}
              map={backStickerMap}
              depthTest
            />
          )}
        </mesh>

        <mesh
          castShadow
          receiveShadow
          geometry={grip.geometry}
          position={grip.position}
          quaternion={grip.quaternion}
          scale={grip.scale}
        >
          <primitive object={gripMat.current} attach="material" />
        </mesh>

        {bat.text.value.trim() ? (
          <Text
            position={[blade.position.x, blade.position.y + textY, blade.position.z + 0.056]}
            rotation={[0, 0, 0]}
            fontSize={0.055}
            maxWidth={0.34}
            color={bat.text.colorId === 'ivory' ? '#f8f5f0' : '#0c0c0d'}
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.0015}
            outlineColor={bat.text.colorId === 'ivory' ? '#334155' : '#e7e5e4'}
          >
            {bat.text.value}
          </Text>
        ) : null}
      </group>
    </Center>
  )
}
