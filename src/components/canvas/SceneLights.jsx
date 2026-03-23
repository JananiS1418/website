/** Fill lights; main IBL comes from drei Environment (studio preset) in ProductCanvas. */
export default function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.18} />
      <directionalLight
        castShadow
        position={[3.5, 6.5, 4.2]}
        intensity={0.55}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={28}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.00015}
      />
      <directionalLight position={[-3.2, 3.5, -2.2]} intensity={0.22} color="#d6cfc4" />
    </>
  )
}
