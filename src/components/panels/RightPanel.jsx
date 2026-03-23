import { Link, useNavigate } from 'react-router-dom'
import { useGarmentStore } from '../../store/useGarmentStore'

export default function RightPanel() {
  const navigate = useNavigate()
  const preview3d = useGarmentStore((s) => s.preview3d)
  const finishId = useGarmentStore((s) => s.finishId)
  const stickerId = useGarmentStore((s) => s.stickerId)

  const basePrice = preview3d === 'ball' ? 99 : 249
  const finishExtra = finishId === 'match-ready' ? 20 : 45
  const stickerExtra = stickerId === 'sticker2' ? 18 : 12
  const total = basePrice + finishExtra + stickerExtra
  const formatPrice = (amount) => `₹${amount.toFixed(2)}`

  return (
    <aside className="order-3 flex flex-col border-stone-200 bg-white p-6 lg:order-none lg:border-l lg:pl-8">
      <h2 className="text-lg font-semibold tracking-tight text-stone-900">Your custom build</h2>
      <p className="mt-1 text-sm text-stone-500">Studio render with real GLB and decals</p>

      <ul className="mt-6 space-y-2 border-t border-stone-100 pt-6 text-sm text-stone-600">
        <li className="flex justify-between gap-4">
          <span>{preview3d === 'ball' ? 'Cricket ball' : 'Cricket bat'}</span>
          <span className="shrink-0 tabular-nums">{formatPrice(basePrice)}</span>
        </li>
        <li className="flex justify-between gap-4">
          <span>{finishId === 'match-ready' ? 'Match Ready finish' : 'Pro Polish finish'}</span>
          <span className="shrink-0 tabular-nums">{formatPrice(finishExtra)}</span>
        </li>
        <li className="flex justify-between gap-4">
          <span>{stickerId === 'sticker2' ? 'Sticker 2 decal' : 'Sticker 1 decal'}</span>
          <span className="shrink-0 tabular-nums">{formatPrice(stickerExtra)}</span>
        </li>
      </ul>

      <div className="mt-8 border-t border-stone-200 pt-6">
        <p className="text-xs font-medium uppercase tracking-wider text-stone-400">Total</p>
        <p className="mt-1 text-3xl font-semibold tracking-tight text-stone-900 tabular-nums">
          {formatPrice(total)}
        </p>
        <p className="mt-1 text-xs text-stone-500">Tax estimated at checkout</p>
      </div>

      <button
        type="button"
        onClick={() => navigate('/checkout')}
        className="mt-8 w-full rounded-full bg-orange-500 py-4 text-center text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-600"
      >
        Proceed to Checkout
      </button>

      <p className="mt-4 text-center text-xs leading-relaxed text-stone-500">
        Order today · receive in ~7 days
        <br />
        <span className="font-medium text-stone-700">Free shipping</span> on custom builds
      </p>

      <Link
        to="/checkout"
        className="mt-6 text-center text-xs font-medium text-stone-600 underline-offset-2 hover:underline"
      >
        View full summary
      </Link>
    </aside>
  )
}
