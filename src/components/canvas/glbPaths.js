// If files are missing, download free GLBs from Sketchfab and place them in /public/assets.
// Texture packs can be sourced from Poly Haven, then copied to /public/assets/textures.

export function publicAssetUrl(relativePath) {
  const path = relativePath.replace(/^\/+/, '')
  const base = import.meta.env.BASE_URL ?? '/'
  return `${base}${path}`
}

export const CRICKET_BAT_GLB = publicAssetUrl('assets/cricket_bat.glb')
export const CRICKET_BALL_GLB = publicAssetUrl('assets/cricket_ball.glb')

export const CRICKET_TEXTURES = {
  wood: publicAssetUrl('assets/textures/wood.jpg'),
  woodNormal: publicAssetUrl('assets/textures/wood-normal.jpg'),
  leather: publicAssetUrl('assets/textures/leather.jpg'),
  leatherNormal: publicAssetUrl('assets/textures/leather-normal.jpg'),
  grip: publicAssetUrl('assets/textures/grip.jpg'),
  sticker1: publicAssetUrl('assets/stickers/sticker1.png'),
  sticker2: publicAssetUrl('assets/stickers/sticker2.png'),
}
