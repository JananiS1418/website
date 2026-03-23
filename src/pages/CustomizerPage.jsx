import LeftPanel from '../components/panels/LeftPanel'
import RightPanel from '../components/panels/RightPanel'
import ProductCanvas from '../components/canvas/ProductCanvas'
import ProductPreview from '../components/preview/ProductPreview'
import { useGarmentStore } from '../store/useGarmentStore'

const previewTabs = [
  { id: 'bat', label: 'Cricket bat' },
  { id: 'ball', label: 'Cricket ball' },
]

export default function CustomizerPage() {
  const preview3d = useGarmentStore((s) => s.preview3d)
  const setPreview3d = useGarmentStore((s) => s.setPreview3d)
  const viewMode = useGarmentStore((s) => s.viewMode)
  const setViewMode = useGarmentStore((s) => s.setViewMode)

  return (
    <div
      className="min-h-dvh bg-[#f5f4f2] text-stone-900 [color-scheme:light]"
      style={{ colorScheme: 'light' }}
    >
      <header className="sticky top-0 z-20 border-b border-stone-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1680px] flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span className="text-lg font-semibold tracking-tight">Cricket Studio</span>
          <div
            className="flex w-full flex-wrap gap-1 rounded-full bg-stone-100 p-1 sm:w-auto"
            role="tablist"
            aria-label="3D preview product"
          >
            {previewTabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={preview3d === t.id}
                onClick={() => setPreview3d(t.id)}
                className={[
                  'flex-1 rounded-full px-3 py-2 text-center text-xs font-semibold transition-colors sm:flex-none sm:px-4',
                  preview3d === t.id
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900',
                ].join(' ')}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex gap-1 rounded-full bg-stone-100 p-1">
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${viewMode === '3d' ? 'bg-stone-900 text-white shadow-md' : 'text-stone-500 hover:text-stone-900'}`}
            >
              3D Engine
            </button>
            <button
              type="button"
              onClick={() => setViewMode('photo')}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${viewMode === 'photo' ? 'bg-stone-900 text-white shadow-md' : 'text-stone-500 hover:text-stone-900'}`}
            >
              Browse View
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1680px] grid-cols-1 gap-0 lg:min-h-[calc(100dvh-120px)] lg:grid-cols-[minmax(280px,400px)_1fr_minmax(260px,320px)]">
        <LeftPanel />
        <main className="order-1 border-stone-200 bg-[#ebeae8] p-4 lg:order-none lg:border-x lg:p-8">
          {viewMode === '3d' ? <ProductCanvas /> : <ProductPreview />}
        </main>
        <RightPanel />
      </div>
    </div>
  )
}
