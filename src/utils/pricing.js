export const BASE_PRICE = {
  bat: 120,
  ball: 40,
}

export function calculateBatPrice(bat) {
  let total = BASE_PRICE.bat

  if (bat.blade?.wood === 'premium') total += 80
  if (bat.grip?.type === 'premium') total += 20

  const hasAnySticker =
    !!bat.sticker?.layers?.front ||
    !!bat.sticker?.layers?.bottom ||
    !!bat.sticker?.layers?.back
  if (hasAnySticker) total += 25

  const name = bat.text?.value?.trim()
  if (name) total += 15

  return total
}

export function calculateBallPrice(ball) {
  let total = BASE_PRICE.ball

  if (ball.leather?.quality === 'premium') total += 15

  const seamCustomized =
    ball.seam?.style === 'pronounced' || ball.seam?.stitchColorId !== 'ivory'

  if (seamCustomized) total += 10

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

export function getBatLineItems(bat) {
  const items = [{ label: 'Cricket bat', amount: BASE_PRICE.bat }]

  if (bat.blade?.wood === 'premium') items.push({ label: 'Premium wood', amount: 80 })
  if (bat.grip?.type === 'premium') items.push({ label: 'Premium grip', amount: 20 })

  const hasAnySticker =
    !!bat.sticker?.layers?.front ||
    !!bat.sticker?.layers?.bottom ||
    !!bat.sticker?.layers?.back
  if (hasAnySticker) items.push({ label: 'Stickers', amount: 25 })

  const name = bat.text?.value?.trim()
  if (name) items.push({ label: 'Custom text', amount: 15 })

  return items
}

export function getBallLineItems(ball) {
  const items = [{ label: 'Cricket ball', amount: BASE_PRICE.ball }]

  if (ball.leather?.quality === 'premium') {
    items.push({ label: 'Leather upgrade', amount: 15 })
  }

  const seamCustomized =
    ball.seam?.style === 'pronounced' || ball.seam?.stitchColorId !== 'ivory'
  if (seamCustomized) items.push({ label: 'Custom seam', amount: 10 })

  return items
}

export function getLineItems(productType, bat, ball) {
  return productType === 'bat' ? getBatLineItems(bat) : getBallLineItems(ball)
}
