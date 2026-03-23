export const ACCENTS = [
  { id: 'standard-buttons', name: 'Standard buttons', subtitle: 'Horn tone', priceExtra: 0 },
  { id: 'metal-buttons', name: 'Metal buttons', subtitle: 'Brushed nickel', priceExtra: 18 },
  { id: 'contrast-piping', name: 'Contrast piping', subtitle: 'Satin edge detail', priceExtra: 35 },
  { id: 'minimal', name: 'Minimal', subtitle: 'Clean lines only', priceExtra: 0 },
]

export function getAccent(id) {
  return ACCENTS.find((a) => a.id === id) ?? ACCENTS[0]
}
