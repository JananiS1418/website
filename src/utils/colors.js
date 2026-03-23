export const BAT_HANDLE_GRIP_COLORS = [
  { id: 'black', label: 'Black', hex: '#0b0b0c' },
  { id: 'white', label: 'White', hex: '#f5f6f7' },
  { id: 'navy', label: 'Navy', hex: '#0f2a43' },
  { id: 'red', label: 'Red', hex: '#6d1717' },
]

export const STICKER_COLOR_PALETTE = [
  { id: 'charcoal', label: 'Charcoal', hex: '#1f2937' },
  { id: 'navy', label: 'Navy', hex: '#1e3a5f' },
  { id: 'red', label: 'Red', hex: '#7f1d1d' },
  { id: 'white', label: 'White', hex: '#f8fafc' },
  { id: 'ivory', label: 'Ivory', hex: '#f5f1e6' },
]

export const BALL_LEATHER_COLORS = [
  { id: 'dark-red', label: 'Dark red', hex: '#7f1d1d' },
  { id: 'white', label: 'White', hex: '#f8fafc' },
  { id: 'pink', label: 'Test-match pink', hex: '#f2b8b8' },
]

export const SEAM_STITCH_COLORS = [
  { id: 'ivory', label: 'Ivory', hex: '#f5f1e6' },
  { id: 'red', label: 'Red', hex: '#7f1d1d' },
  { id: 'black', label: 'Black', hex: '#0b0b0c' },
  { id: 'navy', label: 'Navy', hex: '#1e3a5f' },
]

export function getColorHex(arr, id) {
  return arr.find((c) => c.id === id)?.hex ?? arr[0].hex
}

export function getColorLabel(arr, id) {
  return arr.find((c) => c.id === id)?.label ?? arr[0].label
}
