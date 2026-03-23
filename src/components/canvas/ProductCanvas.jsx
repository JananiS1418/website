import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls, ContactShadows, Bounds } from '@react-three/drei'
import * as THREE from 'three'
import { useGarmentStore } from '../../store/useGarmentStore'
import CricketGLBPreview from './CricketGLBPreview'
import ThreeErrorBoundary from './ThreeErrorBoundary'

export default function ProductCanvas() {
  const preview3d = useGarmentStore((s) => s.preview3d)
  const stickerId = useGarmentStore((s) => s.stickerId)
  const finishId = useGarmentStore((s) => s.finishId)
  
  const gripColor = useGarmentStore((s) => s.gripColor)
  const gripDesign = useGarmentStore((s) => s.gripDesign)
  const stickerBottom = useGarmentStore((s) => s.stickerBottom)
  
  const ballColor = useGarmentStore((s) => s.ballColor)
  const seamColor = useGarmentStore((s) => s.seamColor)

  return (
    <div className="relative h-[min(72vh,640px)] min-h-[420px] w-full overflow-hidden rounded-2xl border border-stone-200 bg-[#f0efed] shadow-inner">
      <ThreeErrorBoundary>
        <Canvas
          shadows
          camera={{ position: [4, 4, 4], fov: 45 }}
        >
          <color attach="background" args={['#ebeae8']} />
          <ambientLight intensity={0.7} />
          <pointLight position={[10, 10, 10]} intensity={1.5} />
          <directionalLight position={[-10, 10, 5]} intensity={1} castShadow />
          
          <Suspense fallback={<mesh><boxGeometry /><meshStandardMaterial color="red" /></mesh>}>
            <Bounds fit clip observe margin={1.2}>
              <CricketGLBPreview 
                item={preview3d} 
                stickerId={stickerId} 
                finishId={finishId} 
                gripColor={gripColor}
                gripDesign={gripDesign}
                stickerBottom={stickerBottom}
                ballColor={ballColor}
                seamColor={seamColor}
              />
            </Bounds>
            <Environment preset="city" />
          </Suspense>

          <mesh position={[0, -0.5, 0]} castShadow>
            <boxGeometry args={[10, 0.1, 10]} />
            <meshStandardMaterial color="#cccccc" />
          </mesh>

          <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 1.5} />
        </Canvas>
      </ThreeErrorBoundary>

      <div className="absolute bottom-4 right-4 text-[10px] font-medium uppercase tracking-widest text-stone-400">
        Debug Mode
      </div>
    </div>
  )
}
