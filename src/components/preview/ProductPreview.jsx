import { useEffect, useRef, useState } from 'react'
import { useGarmentStore } from '../../store/useGarmentStore'
import { IMAGE_PREVIEW_ASSETS } from '../../utils/imagePreviewAssets'
import LayeredBatPreview from './bat/LayeredBatPreview'
import LayeredBallPreview from './ball/LayeredBallPreview'

export default function ProductPreview() {
  const productType = useGarmentStore((s) => s.preview3d)
  const finishId = useGarmentStore((s) => s.finishId)
  const stickerId = useGarmentStore((s) => s.stickerId)
  const stickerBottom = useGarmentStore((s) => s.stickerBottom)
  const gripColor = useGarmentStore((s) => s.gripColor)
  const gripDesign = useGarmentStore((s) => s.gripDesign)

  // Construct a compatible 'bat' object for LayeredBatPreview
  const bat = {
    blade: { base: 'willow', grain: true },
    sticker: {
      style: stickerId === 'sticker2' ? 'pro' : 'minimal', // Note: style depends on front sticker type for now
      primaryColorId: 'navy',
      secondaryColorId: 'ivory',
      layers: { front: true, bottom: stickerBottom !== 'none', back: false },
    },
    grip: { type: gripDesign, colorId: gripColor },
    text: { value: '', position: 'middle', mode: 'printed' },
    finish: finishId === 'pro-polish' ? 'gloss' : 'matte',
  }

  // Construct a compatible 'ball' object for LayeredBallPreview
  const ball = {
    leather: { colorId: 'dark-red' },
    seam: { style: 'standard', stitchColorId: 'ivory' },
    finish: finishId === 'pro-polish' ? 'gloss' : 'matte',
    logo: { enabled: true, style: 'stamp' },
  }

  const [baseLoadedFor, setBaseLoadedFor] = useState(null)
  const rafRef = useRef(null)
  const elRef = useRef(null)
  const isDraggingRef = useRef(false)
  const lastXRef = useRef(0)
  const rotYRef = useRef(0)
  const targetRotYRef = useRef(0)

  // Pointer-tilt, done via direct style updates to keep UI smooth.
  useEffect(() => {
    const el = elRef.current
    if (!el) return

    let targetRx = 0
    let curRx = 0
    let curRotY = rotYRef.current
    let hovering = false

    const onMove = (e) => {
      if (isDraggingRef.current) {
        const dx = e.clientX - lastXRef.current
        lastXRef.current = e.clientX
        targetRotYRef.current += dx * 0.55
        return
      }

      const rect = el.getBoundingClientRect()
      const py = (e.clientY - rect.top) / rect.height
      const ny = py - 0.5

      // Premium: subtle tilt only.
      targetRx = -ny * 7
    }

    const onEnter = () => {
      hovering = true
    }
    const onLeave = () => {
      hovering = false
      targetRx = 0
      isDraggingRef.current = false
    }

    const onDown = (e) => {
      isDraggingRef.current = true
      lastXRef.current = e.clientX
      el.setPointerCapture?.(e.pointerId)
    }

    const onUp = (e) => {
      isDraggingRef.current = false
      el.releasePointerCapture?.(e.pointerId)
    }

    const tick = () => {
      const lerp = (a, b, t) => a + (b - a) * t
      if (!isDraggingRef.current) {
        // Auto-rotation removed per user request.
      }

      curRx = lerp(curRx, targetRx, 0.08)
      curRotY = lerp(curRotY, targetRotYRef.current, 0.12)
      rotYRef.current = curRotY

      const scale = hovering ? 1.015 : 1.0
      el.style.transform = `perspective(900px) rotateX(${curRx}deg) rotateY(${curRotY}deg) scale(${scale})`
      rafRef.current = window.requestAnimationFrame(tick)
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerleave', onLeave)
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
    rafRef.current = window.requestAnimationFrame(tick)

    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerleave', onLeave)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current)
    }
  }, [])

  // Preload base images so the preview doesn’t jump.
  useEffect(() => {
    const src = productType === 'bat' ? IMAGE_PREVIEW_ASSETS.batBase : IMAGE_PREVIEW_ASSETS.ballBase
    const img = new Image()
    img.onload = () => setBaseLoadedFor(productType)
    img.onerror = () => setBaseLoadedFor(productType)
    img.src = src
  }, [productType])

  const showSkeleton = baseLoadedFor !== productType

  const label = productType === 'bat' ? 'Cricket bat preview' : 'Cricket ball preview'

  const containerClass =
    'relative h-full min-h-[320px] w-full overflow-hidden rounded-xl border border-stone-200/70 bg-gradient-to-b from-white/70 to-stone-50/40 shadow-inner lg:min-h-[500px]'

  return (
    <section aria-label={label} className={containerClass}>
      {showSkeleton && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-stone-50/70 backdrop-blur-[2px]">
          <div className="h-9 w-9 animate-spin rounded-full border-2 border-stone-300 border-t-stone-600" />
          <p className="text-sm text-stone-500">Preparing preview…</p>
        </div>
      )}

      <div
        ref={elRef}
        className="absolute inset-0 origin-center cursor-grab active:cursor-grabbing transition-transform duration-300"
        style={{
          transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) scale(1.0)',
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
      >
        <div className="relative h-full w-full">
          {productType === 'bat' ? (
            <LayeredBatPreview bat={bat} />
          ) : (
            <LayeredBallPreview ball={ball} />
          )}
        </div>
      </div>
      <p className="pointer-events-none absolute bottom-3 left-0 right-0 z-20 text-center text-xs text-stone-500/90">
        Drag to rotate 360° · Hover for depth
      </p>
    </section>
  )
}

