import { useMemo } from 'react'
import { Center, Text } from '@react-three/drei'
import * as THREE from 'three'

const skirtProfile = [
  new THREE.Vector2(0.28, 0),
  new THREE.Vector2(0.32, 0.14),
  new THREE.Vector2(0.46, 0.42),
  new THREE.Vector2(0.6, 0.74),
  new THREE.Vector2(0.66, 1.02),
]

/**
 * No external texture URLs — avoids pink/magenta shader fallbacks when CDN maps fail offline.
 * Studio IBL from <Environment /> still gives realistic shading.
 */
export default function GarmentModel({ fabricHex, monogram }) {
  const color = useMemo(() => new THREE.Color(fabricHex), [fabricHex])

  const matProps = useMemo(
    () => ({
      color,
      roughness: 0.62,
      metalness: 0.06,
      envMapIntensity: 1.05,
    }),
    [color],
  )

  return (
    <Center position={[0, -0.35, 0]}>
      <group rotation={[0, 0.2, 0]}>
        <mesh castShadow receiveShadow position={[0, 0.42, 0]}>
          <latheGeometry args={[skirtProfile, 72]} />
          <meshStandardMaterial {...matProps} />
        </mesh>

        <mesh castShadow receiveShadow position={[0, 1.08, 0]}>
          <capsuleGeometry args={[0.26, 0.48, 10, 24]} />
          <meshStandardMaterial {...matProps} />
        </mesh>

        <mesh
          castShadow
          receiveShadow
          position={[-0.4, 1.08, 0]}
          rotation={[0, 0, Math.PI / 2.15]}
        >
          <capsuleGeometry args={[0.09, 0.36, 8, 16]} />
          <meshStandardMaterial {...matProps} />
        </mesh>
        <mesh
          castShadow
          receiveShadow
          position={[0.4, 1.08, 0]}
          rotation={[0, 0, -Math.PI / 2.15]}
        >
          <capsuleGeometry args={[0.09, 0.36, 8, 16]} />
          <meshStandardMaterial {...matProps} />
        </mesh>

        {monogram?.trim() ? (
          <Text
            position={[0, 1.22, 0.27]}
            fontSize={0.065}
            maxWidth={0.45}
            color="#0c0c0d"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.001}
            outlineColor="#ffffff"
          >
            {monogram}
          </Text>
        ) : null}
      </group>
    </Center>
  )
}
