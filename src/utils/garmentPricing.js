import { getFabric } from '../data/fabrics'
import { getStyle } from '../data/garmentStyles'
import { getAccent } from '../data/accents'

export const BASE_PRICE = 399

export function computeGarmentPrice(state) {
  const fabric = getFabric(state.fabricId)
  const style = getStyle(state.styleId)
  const accent = getAccent(state.accentId)
  let total = BASE_PRICE + fabric.priceExtra + style.priceExtra + accent.priceExtra
  if (state.monogram?.trim()) total += 25
  return total
}

export function formatPrice(n) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n)
}

export function getGarmentLineItems(state) {
  const fabric = getFabric(state.fabricId)
  const style = getStyle(state.styleId)
  const accent = getAccent(state.accentId)
  const items = [{ label: 'Custom garment', amount: BASE_PRICE }]
  if (fabric.priceExtra) items.push({ label: fabric.name, amount: fabric.priceExtra })
  if (style.priceExtra) items.push({ label: `${style.name} cut`, amount: style.priceExtra })
  if (accent.priceExtra) items.push({ label: accent.name, amount: accent.priceExtra })
  if (state.monogram?.trim()) items.push({ label: 'Monogram', amount: 25 })
  return items
}
