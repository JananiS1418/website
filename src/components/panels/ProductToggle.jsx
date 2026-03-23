import { useCustomizerStore } from '../../store/useCustomizerStore'

const options = [
  { id: 'bat', label: 'Cricket bat' },
  { id: 'ball', label: 'Cricket ball' },
]

export default function ProductToggle() {
  const productType = useCustomizerStore((s) => s.productType)
  const setProductType = useCustomizerStore((s) => s.setProductType)

  return (
    <div
      className="flex rounded-lg border border-stone-200 bg-stone-50/80 p-1"
      role="tablist"
      aria-label="Product type"
    >
      {options.map((o) => {
        const active = productType === o.id
        return (
          <button
            key={o.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => setProductType(o.id)}
            className={[
              'flex-1 rounded-md px-3 py-2.5 text-sm font-medium transition-all duration-300 ease-out',
              active
                ? 'bg-white text-stone-900 shadow-sm ring-1 ring-stone-200/80'
                : 'text-stone-500 hover:text-stone-800',
            ].join(' ')}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
