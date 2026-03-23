import { useMemo } from 'react'
import { BAT_HANDLE_GRIP_COLORS, STICKER_COLOR_PALETTE, getColorHex } from '../../../utils/colors'
import { IMAGE_PREVIEW_ASSETS } from '../../../utils/imagePreviewAssets'

// Last-resort inline SVG if the bundled URL ever fails (offline tools, strict CSP, etc.).
const BAT_IMG_FALLBACK =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 640"><rect fill="#f4f1ea" width="240" height="640"/><path fill="#c4a574" stroke="#5c4a2e" d="M78 48h84l10 272-18 200-12 78H98l-12-78-18-200z"/><path fill="#1a2332" d="M98 598h44v30H98z"/></svg>',
  )

function hexFromSticker(id) {
  return STICKER_COLOR_PALETTE.find((c) => c.id === id)?.hex ?? '#1e3a5f'
}

function makeTextDataUrl(text, { position, fontFamily, engraved }) {
  const canvas = document.createElement('canvas')
  const w = 700
  const h = 260
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  ctx.clearRect(0, 0, w, h)

  const safe = (text ?? '').trim()
  if (!safe) return ''

  const color = engraved ? 'rgba(30,41,59,0.75)' : 'rgba(248,250,252,0.96)'
  const stroke = engraved ? 'rgba(30,41,59,0.35)' : 'rgba(248,250,252,0.86)'

  // Sporty font feel.
  ctx.font = `900 ${position === 'top' ? 74 : 82}px ${fontFamily}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  ctx.fillStyle = color
  ctx.strokeStyle = stroke
  ctx.lineWidth = 10

  // Engraved: subtle shadow under letters.
  if (engraved) {
    ctx.save()
    ctx.globalAlpha = 0.8
    ctx.shadowColor = 'rgba(0,0,0,0.35)'
    ctx.shadowBlur = 16
    ctx.shadowOffsetY = 6
    ctx.fillText(safe, w / 2, h / 2)
    ctx.restore()

    ctx.strokeText(safe, w / 2, h / 2)
  } else {
    ctx.fillText(safe, w / 2, h / 2)
    ctx.strokeText(safe, w / 2, h / 2)
  }

  return canvas.toDataURL('image/png')
}

function makeStickerDataUrl({ style, primaryHex, secondaryHex, label }) {
  const canvas = document.createElement('canvas')
  const w = 900
  const h = 340
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  ctx.clearRect(0, 0, w, h)

  // Transparent background.
  ctx.save()
  ctx.globalAlpha = 1

  if (style === 'minimal') {
    ctx.fillStyle = primaryHex
    ctx.font = '900 120px system-ui, -apple-system, Segoe UI, Roboto, sans-serif'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillText('CR', 72, h / 2 + 4)

    ctx.strokeStyle = secondaryHex
    ctx.lineWidth = 14
    ctx.beginPath()
    ctx.moveTo(78, h / 2 - 52)
    ctx.lineTo(330, h / 2 - 52)
    ctx.stroke()
  } else if (style === 'pro') {
    ctx.fillStyle = primaryHex
    ctx.globalAlpha = 0.95
    ctx.fillRect(0, 0, w, h)
    ctx.globalAlpha = 1

    ctx.strokeStyle = secondaryHex
    ctx.lineWidth = 26
    for (let x = -140; x < w + 140; x += 140) {
      ctx.beginPath()
      ctx.moveTo(x, -30)
      ctx.lineTo(x + 200, h + 30)
      ctx.stroke()
    }

    ctx.fillStyle = 'rgba(255,255,255,0.88)'
    ctx.font = '800 92px system-ui, -apple-system, Segoe UI, Roboto, sans-serif'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillText('SPORT', 56, h / 2)
  } else {
    // classic
    ctx.strokeStyle = primaryHex
    ctx.lineWidth = 18
    ctx.strokeRect(112, 62, w - 224, h - 124)

    ctx.strokeStyle = secondaryHex
    ctx.lineWidth = 12
    ctx.strokeRect(168, 96, w - 336, h - 192)

    ctx.fillStyle = primaryHex
    ctx.font = '900 92px system-ui, -apple-system, Segoe UI, Roboto, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('BAT', w / 2, h / 2 - 10)

    ctx.fillStyle = secondaryHex
    ctx.font = '700 44px system-ui, -apple-system, Segoe UI, Roboto, sans-serif'
    ctx.fillText(label, w / 2, h / 2 + 60)
  }

  ctx.restore()
  return canvas.toDataURL('image/png')
}

export default function LayeredBatPreview({ bat }) {
  const stickerPrimary = hexFromSticker(bat.sticker.primaryColorId)
  const stickerSecondary = hexFromSticker(bat.sticker.secondaryColorId)
  const isGloss = bat.finish === 'gloss'
  const fontFamily = bat.text.font === 'sporty' ? 'Impact, Haettenschweiler, Arial Black, system-ui' : 'Arial Black, system-ui'
  const engraved = bat.text.mode === 'engraved'
  const willowFilter = bat.blade.base === 'willow' ? 'sepia(0.22) saturate(1.08) brightness(0.98)' : 'none'

  const grainNoiseSrc = useMemo(() => {
    const canvas = document.createElement('canvas')
    const w = 220
    const h = 220
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')
    if (!ctx) return ''
    const imageData = ctx.createImageData(w, h)
    for (let i = 0; i < w * h; i++) {
      // Deterministic pseudo-noise so React renders remain pure.
      const v = ((i * 9301 + 49297) % 233280) / 233280
      const vv = Math.floor(v * 255)
      imageData.data[i * 4 + 0] = vv
      imageData.data[i * 4 + 1] = vv
      imageData.data[i * 4 + 2] = vv
      imageData.data[i * 4 + 3] = 255
    }
    ctx.putImageData(imageData, 0, 0)
    return canvas.toDataURL('image/png')
  }, [])

  const frontStickerSrc = useMemo(() => {
    if (!bat.sticker.layers.front) return ''
    return makeStickerDataUrl({
      style: bat.sticker.style,
      primaryHex: stickerPrimary,
      secondaryHex: stickerSecondary,
      label: 'BRAND',
    })
  }, [bat.sticker.layers.front, bat.sticker.style, stickerPrimary, stickerSecondary])

  const bottomStickerSrc = useMemo(() => {
    if (!bat.sticker.layers.bottom) return ''
    return makeStickerDataUrl({
      style: bat.sticker.style,
      primaryHex: stickerPrimary,
      secondaryHex: stickerSecondary,
      label: 'CRICKET',
    })
  }, [bat.sticker.layers.bottom, bat.sticker.style, stickerPrimary, stickerSecondary])

  const textSrc = useMemo(() => {
    if (!bat.text.value.trim()) return ''
    return makeTextDataUrl(bat.text.value, {
      position: bat.text.position,
      fontFamily,
      engraved,
    })
  }, [bat.text.value, bat.text.position, fontFamily, engraved])

  // Shape overlays: we tint over the regions visually.
  const gripHex = getColorHex(BAT_HANDLE_GRIP_COLORS, bat.grip.colorId)
  const gripPremium = bat.grip.type === 'premium'

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative w-[360px] max-w-[86vw]">
        {/* Base image */}
        <img
          key={IMAGE_PREVIEW_ASSETS.batBase}
          src={IMAGE_PREVIEW_ASSETS.batBase}
          alt="Cricket bat"
          className="block w-full select-none"
          draggable={false}
          style={{ filter: willowFilter }}
          onError={(e) => {
            e.currentTarget.onerror = null
            e.currentTarget.src = BAT_IMG_FALLBACK
          }}
        />

        {/* Grain realism overlay */}
        {bat.blade.grain && (
          <div
            className="pointer-events-none absolute inset-0 rounded-md"
            style={{
              backgroundImage: `url(${grainNoiseSrc})`,
              backgroundSize: '220px 220px',
              opacity: 0.13,
              mixBlendMode: 'multiply',
            }}
          />
        )}

        {/* Stickers */}
        {frontStickerSrc && (
          <img
            src={frontStickerSrc}
            alt="Front sticker"
            draggable={false}
            className="pointer-events-none absolute left-[45%] top-[50%] w-[10%] select-none drop-shadow-sm"
            style={{ opacity: 0.98 }}
          />
        )}

        {bottomStickerSrc && (
          <img
            src={bottomStickerSrc}
            alt="Bottom sticker"
            draggable={false}
            className="pointer-events-none absolute left-[45.5%] top-[63%] w-[9%] select-none"
            style={{ opacity: 0.96 }}
          />
        )}

        {/* Custom player name */}
        {textSrc && (
          <img
            src={textSrc}
            alt="Player name"
            draggable={false}
            className="pointer-events-none absolute left-[45%] w-[10%] select-none"
            style={{
              top: bat.text.position === 'top' ? '46%' : '58%',
              opacity: engraved ? 0.88 : 1,
              filter: isGloss ? 'saturate(1.04) contrast(1.02)' : 'none',
              transform: 'rotate(90deg)',
            }}
          />
        )}

        {/* Grip tint overlay */}
        <div
          className="pointer-events-none absolute left-[48.5%] top-[28%] h-[17%] w-[2.8%] origin-top rounded-sm"
          style={{
            background: `linear-gradient(180deg, ${gripHex} 0%, rgba(0,0,0,0.25) 100%)`,
            opacity: gripPremium ? 0.85 : 0.65,
            mixBlendMode: 'multiply',
            filter: isGloss ? 'saturate(1.05)' : 'none',
          }}
        >
          {gripPremium && (
            <div
              className="absolute inset-0 rounded-full"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(45deg, rgba(0,0,0,0.25) 0px, rgba(0,0,0,0.25) 2px, rgba(255,255,255,0.12) 3px, rgba(255,255,255,0.12) 6px)',
                opacity: 0.55,
              }}
            />
          )}
        </div>

        {/* Finish effects */}
        {isGloss && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(115deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.0) 40%, rgba(255,255,255,0.18) 72%, rgba(255,255,255,0) 100%)',
              opacity: 0.28,
              mixBlendMode: 'screen',
            }}
          />
        )}
        {/* Subtle overall depth shadow */}
        <div
          className="pointer-events-none absolute -bottom-2 left-1/2 h-[24px] w-[88%] -translate-x-1/2 rounded-full blur-xl"
          style={{
            background: 'rgba(0,0,0,0.18)',
            opacity: 0.35,
          }}
        />
      </div>
    </div>
  )
}

