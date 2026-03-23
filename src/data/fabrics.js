export const FABRICS = [
  { id: 'midnight', name: 'Midnight twill', subtitle: 'Navy — 120s wool', hex: '#1e2a44', priceExtra: 0, tag: null },
  { id: 'charcoal', name: 'Charcoal melange', subtitle: 'Cool grey blend', hex: '#3d4552', priceExtra: 20, tag: null },
  { id: 'slate', name: 'Slate herringbone', subtitle: 'Blue-grey weave', hex: '#4a5d6a', priceExtra: 35, tag: 'NEW' },
  { id: 'ivory', name: 'Ivory linen', subtitle: 'Light summer blend', hex: '#ebe6dc', priceExtra: 15, tag: null },
  { id: 'camel', name: 'Camel wool', subtitle: 'Warm neutral', hex: '#c4a574', priceExtra: 40, tag: null },
  { id: 'wine', name: 'Wine twill', subtitle: 'Deep merlot', hex: '#5c1f2e', priceExtra: 25, tag: null },
  { id: 'forest', name: 'Forest sateen', subtitle: 'Muted green', hex: '#2d4a3e', priceExtra: 30, tag: null },
  { id: 'black', name: 'Jet worsted', subtitle: 'Classic black', hex: '#121418', priceExtra: 0, tag: null },
  { id: 'powder', name: 'Powder blue', subtitle: 'Soft pastel', hex: '#b8c9d9', priceExtra: 18, tag: 'NEW' },
  { id: 'sand', name: 'Sand linen', subtitle: 'Desert tone', hex: '#d4c4a8', priceExtra: 22, tag: null },
  { id: 'ruby', name: 'Ruby velvet', subtitle: 'Evening weight', hex: '#7c1c2b', priceExtra: 55, tag: null },
  { id: 'pearl', name: 'Pearl silk mix', subtitle: 'Subtle sheen', hex: '#e8e4ef', priceExtra: 48, tag: null },
]

export function getFabric(id) {
  return FABRICS.find((f) => f.id === id) ?? FABRICS[0]
}
