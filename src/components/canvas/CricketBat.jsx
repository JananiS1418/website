import { useMemo } from 'react'
import * as THREE from 'three'
import { useTexture } from '@react-three/drei'
import { TEXTURES } from '../../utils/textureUrls'
import { BAT_HANDLE_GRIP_COLORS, getColorHex } from '../../utils/colors'

function makeCanvasTexture(draw) {
  const texCanvas = document.createElement('canvas')
  const w = 512
  const h = 256
  texCanvas.width = w
  texCanvas.height = h
  const ctx = texCanvas.getContext('2d')
  if (!ctx) return null

  draw(ctx, w, h)

  const canvasTexture = new THREE.CanvasTexture(texCanvas)
  canvasTexture.anisotropy = 8
  canvasTexture.colorSpace = THREE.SRGBColorSpace
  canvasTexture.needsUpdate = true
  return canvasTexture
}

function StickerPlane({ visible, position, rotation, size, style, primaryHex, secondaryHex, layerLabel }) {
  const stickerMap = useMemo(() => {
    return makeCanvasTexture((ctx, w, h) => {
      ctx.clearRect(0, 0, w, h)

      // Transparent background; stickers are overlays.
      const primary = primaryHex
      const secondary = secondaryHex
      const label = layerLabel

      ctx.save()
      ctx.globalAlpha = 1

      if (style === 'minimal') {
        ctx.fillStyle = primary
        ctx.font = '700 66px system-ui, -apple-system, Segoe UI, Roboto, sans-serif'
        ctx.textAlign = 'left'
        ctx.textBaseline = 'middle'
        ctx.fillText('CR', 40, h / 2 + 2)

        ctx.strokeStyle = secondary
        ctx.lineWidth = 6
        ctx.beginPath()
        ctx.moveTo(46, 54)
        ctx.lineTo(186, 54)
        ctx.stroke()
      } else if (style === 'pro') {
        ctx.fillStyle = primary
        ctx.fillRect(0, 0, w, h)
        ctx.globalAlpha = 0.92
        ctx.strokeStyle = secondary
        ctx.lineWidth = 18
        for (let x = -60; x < w + 60; x += 90) {
          ctx.beginPath()
          ctx.moveTo(x, -20)
          ctx.lineTo(x + 120, h + 20)
          ctx.stroke()
        }

        ctx.globalAlpha = 1
        ctx.fillStyle = 'rgba(255,255,255,0.86)'
        ctx.font = '600 54px system-ui, -apple-system, Segoe UI, Roboto, sans-serif'
        ctx.textAlign = 'left'
        ctx.textBaseline = 'middle'
        ctx.fillText('SPORT', 34, h / 2)
      } else {
        ctx.strokeStyle = primary
        ctx.lineWidth = 14
        ctx.strokeRect(58, 44, w - 116, h - 88)
        ctx.strokeStyle = secondary
        ctx.lineWidth = 10
        ctx.strokeRect(80, 66, w - 160, h - 132)

        ctx.fillStyle = primary
        ctx.font = '700 44px system-ui, -apple-system, Segoe UI, Roboto, sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText('BAT', w / 2, h / 2)

        ctx.fillStyle = secondary
        ctx.font = '600 26px system-ui, -apple-system, Segoe UI, Roboto, sans-serif'
        ctx.fillText(label, w / 2, h / 2 + 44)
      }

      ctx.restore()
    })
  }, [style, primaryHex, secondaryHex, layerLabel])

  if (!visible || !stickerMap) return null

  return (
    <mesh position={position} rotation={rotation} castShadow={false} receiveShadow={false}>
      <planeGeometry args={size} />
      <meshPhysicalMaterial
        map={stickerMap}
        transparent
        opacity={0.98}
        roughness={0.55}
        metalness={0}
        clearcoat={0}
      />
    </mesh>
  )
}

function CustomTextPlane({ value, mode, position, finish }) {
  const textMap = useMemo(() => {
    const v = value.trim()
    if (!v) return null

    return makeCanvasTexture((ctx, w, h) => {
      ctx.clearRect(0, 0, w, h)

      const color = mode === 'engraved' ? 'rgba(245,241,230,0.58)' : 'rgba(248,250,252,0.95)'
      const stroke = mode === 'engraved' ? 'rgba(245,241,230,0.38)' : 'rgba(248,250,252,0.95)'

      ctx.fillStyle = color
      ctx.strokeStyle = stroke
      ctx.lineWidth = 10
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      const fontSize = v.length > 8 ? 46 : 56
      ctx.font = `700 ${fontSize}px system-ui, -apple-system, Segoe UI, Roboto, sans-serif`
      ctx.fillText(v, w / 2, h / 2)

      ctx.globalAlpha = mode === 'engraved' ? 0.55 : 0.92
      ctx.strokeText(v, w / 2, h / 2)
      ctx.globalAlpha = 1
    })
  }, [value, mode])

  if (!value.trim() || !textMap) return null

  const y = position === 'top' ? 0.72 : 0.55

  return (
    <mesh position={[0, y, 0.04]}>
      <planeGeometry args={[0.24, 0.08]} />
      <meshPhysicalMaterial
        map={textMap}
        transparent
        opacity={mode === 'engraved' ? 0.4 : 1}
        roughness={finish === 'gloss' ? 0.35 : 0.6}
        metalness={0}
        bumpMap={mode === 'engraved' ? textMap : undefined}
        bumpScale={mode === 'engraved' ? 0.02 : 0}
        clearcoat={mode === 'engraved' ? 0 : finish === 'gloss' ? 0.35 : 0}
      />
    </mesh>
  )
}

export default function CricketBat({ bat, groupRef }) {
  const [roughDiff, roughNormal, roughRough, willowDiff, willowNormal, willowRough, grainNormal] = useTexture([
    TEXTURES.roughWood.diff,
    TEXTURES.roughWood.normal,
    TEXTURES.roughWood.rough,
    TEXTURES.willow.diff,
    TEXTURES.willow.normal,
    TEXTURES.willow.rough,
    TEXTURES.fineGrainNormal.normal,
  ])

  const [rubberDiff, rubberNormal, rubberRough, premiumDiff, premiumNormal, premiumRough] = useTexture([
    TEXTURES.rubber.diff,
    TEXTURES.rubber.normal,
    TEXTURES.rubber.rough,
    TEXTURES.premiumRubber.diff,
    TEXTURES.premiumRubber.normal,
    TEXTURES.premiumRubber.rough,
  ])

  const bladeBaseTex =
    bat.blade.base === 'willow'
      ? { diff: willowDiff, normal: willowNormal, rough: willowRough }
      : { diff: roughDiff, normal: roughNormal, rough: roughRough }

  const gripTex =
    bat.grip.type === 'premium'
      ? { diff: premiumDiff, normal: premiumNormal, rough: premiumRough }
      : { diff: rubberDiff, normal: rubberNormal, rough: rubberRough }

  const gripTintHex = getColorHex(BAT_HANDLE_GRIP_COLORS, bat.grip.colorId)
  const isGloss = bat.finish === 'gloss'

  const bladeRoughness = isGloss ? 0.22 : 0.72
  const bladeClearcoat = isGloss ? 0.55 : 0
  const bladeClearcoatRoughness = isGloss ? 0.18 : 1

  const stickerPrimaryHex =
    bat.sticker.primaryColorId === 'navy'
      ? '#1e3a5f'
      : bat.sticker.primaryColorId === 'red'
        ? '#7f1d1d'
        : bat.sticker.primaryColorId === 'charcoal'
          ? '#1f2937'
          : bat.sticker.primaryColorId === 'white'
            ? '#f8fafc'
            : '#f5f1e6'

  const stickerSecondaryHex =
    bat.sticker.secondaryColorId === 'navy'
      ? '#1e3a5f'
      : bat.sticker.secondaryColorId === 'red'
        ? '#7f1d1d'
        : bat.sticker.secondaryColorId === 'charcoal'
          ? '#1f2937'
          : bat.sticker.secondaryColorId === 'white'
            ? '#f8fafc'
            : '#f5f1e6'

  return (
    <group ref={groupRef} dispose={null}>
      <group position={[0, -0.15, 0]} rotation={[0, 0.35, 0]}>
        {/* Blade */}
        <mesh castShadow receiveShadow position={[0, 0.52, 0]}>
          <boxGeometry args={[0.33, 0.96, 0.045]} />
          <meshPhysicalMaterial
            map={bladeBaseTex.diff}
            normalMap={bladeBaseTex.normal}
            roughnessMap={bladeBaseTex.rough}
            roughness={bladeRoughness}
            metalness={0.02}
            bumpMap={bat.blade.grain ? grainNormal : undefined}
            bumpScale={bat.blade.grain ? 0.03 : 0}
            clearcoat={bladeClearcoat}
            clearcoatRoughness={bladeClearcoatRoughness}
          />
        </mesh>

        {/* Blade edge highlight */}
        <mesh castShadow receiveShadow position={[0, 0.52, 0.024]}>
          <boxGeometry args={[0.31, 0.93, 0.008]} />
          <meshPhysicalMaterial
            color={new THREE.Color(0xffffff)}
            roughness={isGloss ? 0.18 : 0.7}
            metalness={0.02}
            transparent
            opacity={0.22}
            clearcoat={isGloss ? 0.4 : 0}
          />
        </mesh>

        {/* Handle */}
        <mesh
          castShadow
          receiveShadow
          position={[0, -0.05, 0]}
          scale={[1.02, bat.grip.type === 'premium' ? 1.12 : 1, 1.02]}
        >
          <cylinderGeometry args={[0.028, 0.032, 0.34, 26]} />
          <meshPhysicalMaterial
            map={gripTex.diff}
            normalMap={gripTex.normal}
            roughnessMap={gripTex.rough}
            roughness={bat.grip.type === 'premium' ? 0.55 : 0.72}
            metalness={0}
            color={new THREE.Color(gripTintHex)}
            clearcoat={isGloss ? 0.12 : 0}
            clearcoatRoughness={0.6}
          />
        </mesh>

        {/* Shoulder */}
        <mesh castShadow position={[0, 0.12, 0]}>
          <boxGeometry args={[0.105, 0.08, 0.05]} />
          <meshPhysicalMaterial
            map={bladeBaseTex.diff}
            normalMap={bladeBaseTex.normal}
            roughnessMap={bladeBaseTex.rough}
            roughness={isGloss ? 0.28 : 0.75}
            clearcoat={isGloss ? 0.35 : 0}
          />
        </mesh>

        {/* Sticker overlays (layered) */}
        <StickerPlane
          visible={bat.sticker.layers.front}
          position={[0, 0.58, 0.041]}
          rotation={[0, 0, 0]}
          size={[0.25, 0.085]}
          style={bat.sticker.style}
          primaryHex={stickerPrimaryHex}
          secondaryHex={stickerSecondaryHex}
          layerLabel="FRONT"
        />
        <StickerPlane
          visible={bat.sticker.layers.back}
          position={[0, 0.58, -0.041]}
          rotation={[0, Math.PI, 0]}
          size={[0.25, 0.085]}
          style={bat.sticker.style}
          primaryHex={stickerPrimaryHex}
          secondaryHex={stickerSecondaryHex}
          layerLabel="BACK"
        />
        <StickerPlane
          visible={bat.sticker.layers.bottom}
          position={[0, 0.36, 0.041]}
          rotation={[0, 0, 0]}
          size={[0.22, 0.075]}
          style={bat.sticker.style}
          primaryHex={stickerSecondaryHex}
          secondaryHex={stickerPrimaryHex}
          layerLabel="BOTTOM"
        />

        {/* Custom player name */}
        <CustomTextPlane value={bat.text.value} mode={bat.text.mode} position={bat.text.position} finish={bat.finish} />
      </group>
    </group>
  )
}
