export const GARMENT_STYLES = [
  { id: 'classic', name: 'Classic', subtitle: 'Timeless lapels & drape', priceExtra: 0 },
  { id: 'tailored', name: 'Tailored', subtitle: 'Closer fit, structured', priceExtra: 45 },
  { id: 'relaxed', name: 'Relaxed', subtitle: 'Soft shoulders, easy', priceExtra: 25 },
]

export function getStyle(id) {
  return GARMENT_STYLES.find((s) => s.id === id) ?? GARMENT_STYLES[0]
}
