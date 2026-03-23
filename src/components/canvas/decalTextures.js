import * as THREE from 'three'

export function makeStickerCanvasTexture({
  style = 'minimal',
  primary = '#1e3a5f',
  secondary = '#f5f1e6',
  text = 'CR',
}) {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  ctx.clearRect(0, 0, canvas.width, canvas.height)

  if (style === 'minimal') {
    ctx.fillStyle = primary
    ctx.font = '900 250px Arial Black, system-ui'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillText('CR', 80, 250)
    ctx.strokeStyle = secondary
    ctx.lineWidth = 22
    ctx.beginPath()
    ctx.moveTo(86, 110)
    ctx.lineTo(420, 110)
    ctx.stroke()
  } else if (style === 'pro') {
    ctx.fillStyle = primary
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.strokeStyle = secondary
    ctx.lineWidth = 40
    for (let x = -220; x < 1400; x += 200) {
      ctx.beginPath()
      ctx.moveTo(x, -40)
      ctx.lineTo(x + 240, 560)
      ctx.stroke()
    }
    ctx.fillStyle = 'rgba(255,255,255,0.88)'
    ctx.font = '800 180px Arial Black, system-ui'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillText('SPORT', 80, 256)
  } else {
    ctx.strokeStyle = primary
    ctx.lineWidth = 34
    ctx.strokeRect(130, 80, 764, 350)
    ctx.strokeStyle = secondary
    ctx.lineWidth = 16
    ctx.strokeRect(180, 120, 664, 270)
    ctx.fillStyle = primary
    ctx.font = '900 170px Arial Black, system-ui'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(text, 512, 252)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.needsUpdate = true
  return texture
}

export function makeBallLogoTexture({
  style = 'stamp',
  color = '#f5f1e6',
}) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  ctx.clearRect(0, 0, 512, 512)
  ctx.strokeStyle = color
  ctx.fillStyle = color

  if (style === 'stamp') {
    ctx.lineWidth = 16
    ctx.beginPath()
    ctx.arc(256, 256, 180, 0, Math.PI * 2)
    ctx.stroke()
    ctx.font = '900 120px Arial Black, system-ui'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('CR', 256, 256)
  } else {
    ctx.font = '900 110px Arial Black, system-ui'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('ELITE', 256, 256)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.needsUpdate = true
  return texture
}

