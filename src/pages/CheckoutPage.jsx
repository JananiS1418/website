import { Link } from 'react-router-dom'
import { useGarmentStore } from '../store/useGarmentStore'
import { formatPrice, getGarmentLineItems } from '../utils/garmentPricing'
import { getFabric } from '../data/fabrics'
import { getStyle } from '../data/garmentStyles'
import { getAccent } from '../data/accents'

export default function CheckoutPage() {
  const fabricId = useGarmentStore((s) => s.fabricId)
  const styleId = useGarmentStore((s) => s.styleId)
  const accentId = useGarmentStore((s) => s.accentId)
  const monogram = useGarmentStore((s) => s.monogram)
  const total = useGarmentStore((s) => s.price)

  const state = { fabricId, styleId, accentId, monogram }
  const lines = getGarmentLineItems(state)
  const fabric = getFabric(fabricId)
  const style = getStyle(styleId)
  const accent = getAccent(accentId)

  return (
    <div className="mx-auto max-w-lg px-4 py-10 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-400">Checkout</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900">Order summary</h1>
      <p className="mt-2 text-sm text-stone-500">
        Review your build. Payment is not processed in this demo.
      </p>

      <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <span
            className="h-14 w-14 shrink-0 rounded-2xl border border-stone-200 shadow-inner"
            style={{ backgroundColor: fabric.hex }}
          />
          <div>
            <p className="font-semibold text-stone-900">Custom garment</p>
            <p className="text-sm text-stone-500">{fabric.name}</p>
          </div>
        </div>

        <dl className="mt-6 space-y-3 border-t border-stone-100 pt-6 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-stone-500">Cut</dt>
            <dd className="text-right font-medium text-stone-800">{style.name}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-stone-500">Accents</dt>
            <dd className="text-right font-medium text-stone-800">{accent.name}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-stone-500">Monogram</dt>
            <dd className="text-right font-medium text-stone-800">
              {monogram.trim() ? monogram : 'None'}
            </dd>
          </div>
        </dl>

        <ul className="mt-6 space-y-2 border-t border-stone-100 pt-6 text-sm text-stone-600">
          {lines.map((row) => (
            <li key={row.label} className="flex justify-between">
              <span>{row.label}</span>
              <span className="tabular-nums">{formatPrice(row.amount)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-baseline justify-between border-t border-stone-200 pt-6">
          <span className="text-sm font-medium text-stone-700">Total due</span>
          <span className="text-2xl font-semibold tracking-tight text-stone-900 tabular-nums">
            {formatPrice(total)}
          </span>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          className="flex-1 rounded-full bg-orange-500 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
        >
          Place order (demo)
        </button>
        <Link
          to="/"
          className="flex flex-1 items-center justify-center rounded-full border border-stone-300 bg-white py-3.5 text-center text-sm font-medium text-stone-800 transition-colors hover:bg-stone-50"
        >
          Back to studio
        </Link>
      </div>
    </div>
  )
}
