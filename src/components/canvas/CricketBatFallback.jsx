import * as THREE from 'three'

import { BAT_HANDLE_GRIP_COLORS } from '../../utils/colors'

function colorFromGrip(gripColorId) {
  return (
    BAT_HANDLE_GRIP_COLORS.find((c) => c.id === gripColorId)?.hex ??
    BAT_HANDLE_GRIP_COLORS[0].hex
  )
}

export default function CricketBatFallback({ bat, groupRef, visible }) {
  if (!visible) return null
  const gripHex = colorFromGrip(bat.grip.colorId)
  const bladeTint = bat.blade.base === 'willow' ? '#d7b36a' : '#a87542'

  return (
    <group ref={groupRef}>
      <group position={[0, -0.15, 0]} rotation={[0, 0.35, 0]}>
        <mesh castShadow receiveShadow position={[0, 0.52, 0]}>
          <boxGeometry args={[0.33, 0.96, 0.045]} />
          <meshPhysicalMaterial
            color={new THREE.Color(bladeTint)}
            roughness={bat.finish === 'gloss' ? 0.22 : 0.72}
            metalness={0.02}
            clearcoat={bat.finish === 'gloss' ? 0.5 : 0}
          />
        </mesh>

        <mesh castShadow receiveShadow position={[0, 0.52, 0.024]}>
          <boxGeometry args={[0.31, 0.93, 0.008]} />
          <meshPhysicalMaterial
            color={new THREE.Color('#ffffff')}
            roughness={0.7}
            transparent
            opacity={0.18}
          />
        </mesh>

        <mesh
          castShadow
          receiveShadow
          position={[0, -0.05, 0]}
          scale={[1.02, bat.grip.type === 'premium' ? 1.12 : 1, 1.02]}
        >
          <cylinderGeometry args={[0.028, 0.032, 0.34, 26]} />
          <meshPhysicalMaterial
            color={new THREE.Color(gripHex)}
            roughness={bat.grip.type === 'premium' ? 0.55 : 0.72}
            metalness={0}
            clearcoat={bat.finish === 'gloss' ? 0.12 : 0}
          />
        </mesh>
      </group>
    </group>
  )
}

