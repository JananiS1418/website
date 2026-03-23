import { useMemo } from 'react'
import { getColorHex, BALL_LEATHER_COLORS, SEAM_STITCH_COLORS } from '../../../utils/colors'
import { IMAGE_PREVIEW_ASSETS } from '../../../utils/imagePreviewAssets'

const BALL_IMG_FALLBACK =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect fill="#e8e6e3" width="400" height="400"/><circle cx="200" cy="200" r="150" fill="#d97706" stroke="#5c2e0a" stroke-width="2"/></svg>',
  )

function leatherTint(colorId) {
  const hex = getColorHex(BALL_LEATHER_COLORS, colorId)
  return hex
}

function makeSeamDataUrl({ style, stitchHex }) {
  const canvas = document.createElement('canvas')
  const w = 520
  const h = 520
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  ctx.clearRect(0, 0, w, h)

  // Seam ring: draw a couple of ellipses for visual punch.
  const cx = w / 2
  const cy = h / 2

  ctx.save()
  ctx.strokeStyle = stitchHex
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.globalAlpha = style === 'pronounced' ? 0.95 : 0.72
  ctx.lineWidth = style === 'pronounced' ? 16 : 10

  // Vertical seam
  ctx.beginPath()
  ctx.ellipse(cx, cy, 190, 160, 0, 0, Math.PI * 2)
  ctx.stroke()

  // Horizontal seam
  ctx.beginPath()
  ctx.ellipse(cx, cy, 170, 150, Math.PI / 2, 0, Math.PI * 2)
  ctx.stroke()

  // Helper stitches
  ctx.globalAlpha = style === 'pronounced' ? 0.95 : 0.65
  ctx.lineWidth = style === 'pronounced' ? 6 : 4
  for (let i = 0; i < 18; i++) {
    const t = i / 17
    const x = cx + Math.cos(t * Math.PI * 2) * 195 * 0.5
    const y = cy + Math.sin(t * Math.PI * 2) * 165 * 0.5
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + 10, y)
    ctx.stroke()
  }

  ctx.restore()
  return canvas.toDataURL('image/png')
}

export default function LayeredBallPreview({ ball }) {
  const isGloss = ball.finish === 'gloss'
  const tintHex = leatherTint(ball.leather.colorId)
  const seamStitchHex = getColorHex(SEAM_STITCH_COLORS, ball.seam.stitchColorId)

  const seamSrc = useMemo(() => {
    return makeSeamDataUrl({ style: ball.seam.style, stitchHex: seamStitchHex })
  }, [ball.seam.style, seamStitchHex])

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative w-[300px] max-w-[72vw]">
        <img
          key={IMAGE_PREVIEW_ASSETS.ballBase}
          src={IMAGE_PREVIEW_ASSETS.ballBase}
          alt="Cricket ball"
          draggable={false}
          className="block w-full select-none"
          onError={(e) => {
            e.currentTarget.onerror = null
            e.currentTarget.src = BALL_IMG_FALLBACK
          }}
        />

        {/* Leather color tint overlay */}
        <div
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background: tintHex,
            opacity:
              ball.leather.colorId === 'dark-red'
                ? 0.45
                : ball.leather.colorId === 'white'
                  ? 0.28
                  : 0.38,
            mixBlendMode:
              ball.leather.colorId === 'white' ? 'screen' : 'multiply',
            filter:
              ball.leather.colorId === 'pink'
                ? 'saturate(1.35) hue-rotate(-8deg)'
                : 'none',
          }}
        />

        {/* Seam overlay */}
        {seamSrc && (
          <img
            src={seamSrc}
            alt="Ball seam"
            draggable={false}
            className="pointer-events-none absolute inset-0 select-none"
            style={{
              opacity: ball.seam.style === 'pronounced' ? 1 : 0.92,
              mixBlendMode: 'multiply',
            }}
          />
        )}

        {/* Gloss / shine */}
        {isGloss && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.2) 15%, rgba(255,255,255,0) 45%), linear-gradient(130deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0) 35%)',
              opacity: 0.28,
              mixBlendMode: 'screen',
            }}
          />
        )}

        {/* Depth shadow */}
        <div
          className="pointer-events-none absolute -bottom-4 left-1/2 h-[32px] w-[90%] -translate-x-1/2 rounded-full blur-xl"
          style={{ background: 'rgba(0,0,0,0.18)', opacity: 0.5 }}
        />
      </div>
    </div>
  )
}

