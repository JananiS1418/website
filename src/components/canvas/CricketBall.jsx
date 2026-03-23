import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { TEXTURES } from '../../utils/textureUrls'
import { SEAM_STITCH_COLORS, BALL_LEATHER_COLORS, getColorHex } from '../../utils/colors'

function getLeatherTintHex(colorId) {
  if (colorId === 'pink') return '#f2b8b8'
  if (colorId === 'white') return '#f8fafc'
  return '#7f1d1d'
}

export default function CricketBall({ ball, groupRef }) {
  // Poly Haven's `leather_red_03` asset is missing the diffuse JPG in this environment.
  // To keep the 3D viewer stable, we only use normal + roughness maps
  // and apply the leather color via `color`.
  const [leatherRedNormal, leatherRedRough, leatherWhiteNormal, leatherWhiteRough] = useTexture([
    TEXTURES.leatherRed03.normal,
    TEXTURES.leatherRed03.rough,
    TEXTURES.leatherWhite.normal,
    TEXTURES.leatherWhite.rough,
  ])

  const isGloss = ball.finish === 'gloss'
  const leatherTintHex = getLeatherTintHex(ball.leather.colorId)
  const seamTintHex = getColorHex(SEAM_STITCH_COLORS, ball.seam.stitchColorId)

  const seamProminent = ball.seam.style === 'pronounced'
  const torusMinorRadius = seamProminent ? 0.017 : 0.010
  const torusScale = seamProminent ? 1.28 : 1.0

  const leatherRoughness = isGloss ? 0.25 : 0.72

  return (
    <group ref={groupRef} dispose={null}>
      <group position={[0, 0.12, 0]}>
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[0.38, 60, 60]} />
          <meshPhysicalMaterial
            color={new THREE.Color(leatherTintHex)}
            normalMap={
              ball.leather.colorId === 'white' ? leatherWhiteNormal : leatherRedNormal
            }
            roughnessMap={
              ball.leather.colorId === 'white' ? leatherWhiteRough : leatherRedRough
            }
            roughness={leatherRoughness}
            metalness={0.02}
            clearcoat={isGloss ? 0.55 : 0}
            clearcoatRoughness={0.2}
          />
        </mesh>

        {/* Seam ring overlays */}
        <mesh castShadow rotation={[0, 0, Math.PI / 2]} scale={[torusScale, torusScale, torusScale]}>
          <torusGeometry args={[0.38, torusMinorRadius, 10, 84]} />
          <meshPhysicalMaterial
            color={new THREE.Color(seamTintHex)}
            roughness={0.6}
            metalness={0}
            clearcoat={isGloss ? 0.15 : 0}
          />
        </mesh>
        <mesh castShadow rotation={[Math.PI / 2, 0, 0]} scale={[torusScale, torusScale, torusScale]}>
          <torusGeometry args={[0.38, torusMinorRadius, 10, 84]} />
          <meshPhysicalMaterial
            color={new THREE.Color(seamTintHex)}
            roughness={0.6}
            metalness={0}
            clearcoat={isGloss ? 0.15 : 0}
          />
        </mesh>

        {seamProminent && (
          <>
            <mesh castShadow rotation={[0, 0, Math.PI / 2]} scale={[torusScale, torusScale, torusScale]}>
              <torusGeometry args={[0.377, torusMinorRadius * 0.62, 10, 84]} />
              <meshPhysicalMaterial color={new THREE.Color(seamTintHex)} roughness={0.7} metalness={0} />
            </mesh>
            <mesh castShadow rotation={[Math.PI / 2, 0, 0]} scale={[torusScale, torusScale, torusScale]}>
              <torusGeometry args={[0.377, torusMinorRadius * 0.62, 10, 84]} />
              <meshPhysicalMaterial color={new THREE.Color(seamTintHex)} roughness={0.7} metalness={0} />
            </mesh>
          </>
        )}
      </group>
    </group>
  )
}
