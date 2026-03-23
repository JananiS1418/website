import * as THREE from 'three'

export default function CricketBallFallback({ ball, groupRef, visible }) {
  if (!visible) return null

  const isGloss = ball.finish === 'gloss'
  const leatherHex =
    ball.leather.colorId === 'white' ? '#f8fafc' : ball.leather.colorId === 'pink' ? '#f2b8b8' : '#7f1d1d'
  const seamHex = ball.seam.stitchColorId === 'ivory' ? '#f5f1e6' : ball.seam.stitchColorId === 'red' ? '#7f1d1d' : '#0b0b0c'
  const seamProminent = ball.seam.style === 'pronounced'

  const torusMinorRadius = seamProminent ? 0.017 : 0.010
  const torusScale = seamProminent ? 1.28 : 1.0
  const leatherRoughness = isGloss ? 0.25 : 0.72

  return (
    <group ref={groupRef}>
      <group position={[0, 0.12, 0]}>
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[0.38, 60, 60]} />
          <meshPhysicalMaterial
            color={new THREE.Color(leatherHex)}
            roughness={leatherRoughness}
            metalness={0.02}
            clearcoat={isGloss ? 0.55 : 0}
            clearcoatRoughness={0.2}
          />
        </mesh>

        <mesh castShadow rotation={[0, 0, Math.PI / 2]} scale={[torusScale, torusScale, torusScale]}>
          <torusGeometry args={[0.38, torusMinorRadius, 10, 84]} />
          <meshPhysicalMaterial color={new THREE.Color(seamHex)} roughness={0.6} metalness={0} />
        </mesh>

        <mesh castShadow rotation={[Math.PI / 2, 0, 0]} scale={[torusScale, torusScale, torusScale]}>
          <torusGeometry args={[0.38, torusMinorRadius, 10, 84]} />
          <meshPhysicalMaterial color={new THREE.Color(seamHex)} roughness={0.6} metalness={0} />
        </mesh>
      </group>
    </group>
  )
}

