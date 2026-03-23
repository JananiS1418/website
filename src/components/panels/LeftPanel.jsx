import { useGarmentStore } from '../../store/useGarmentStore'
import { BAT_HANDLE_GRIP_COLORS, BALL_LEATHER_COLORS, SEAM_STITCH_COLORS, getColorHex } from '../../utils/colors'

export default function LeftPanel() {
  const preview3d = useGarmentStore((s) => s.preview3d)
  const setPreview3d = useGarmentStore((s) => s.setPreview3d)
  const finishId = useGarmentStore((s) => s.finishId)
  const setFinishId = useGarmentStore((s) => s.setFinishId)
  
  const stickerId = useGarmentStore((s) => s.stickerId)
  const setStickerId = useGarmentStore((s) => s.setStickerId)
  const stickerBottom = useGarmentStore((s) => s.stickerBottom)
  const setStickerBottom = useGarmentStore((s) => s.setStickerBottom)
  
  const gripColor = useGarmentStore((s) => s.gripColor)
  const setGripColor = useGarmentStore((s) => s.setGripColor)
  const gripDesign = useGarmentStore((s) => s.gripDesign)
  const setGripDesign = useGarmentStore((s) => s.setGripDesign)
  
  const ballColor = useGarmentStore((s) => s.ballColor)
  const setBallColor = useGarmentStore((s) => s.setBallColor)
  const seamColor = useGarmentStore((s) => s.seamColor)
  const setSeamColor = useGarmentStore((s) => s.setSeamColor)

  return (
    <aside className="order-2 flex min-h-0 flex-col overflow-y-auto border-stone-200 bg-white p-5 lg:order-none lg:border-r">
      <h2 className="text-lg font-semibold tracking-tight text-stone-900">Customize</h2>
      <p className="mt-1 text-sm text-stone-500">Real GLB + texture workflow</p>

      <div className="mt-6 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Product</p>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setPreview3d('bat')}
            className={`rounded-xl border px-3 py-2 text-sm font-medium transition-colors ${preview3d === 'bat' ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-200 hover:border-stone-300'}`}
          >
            Cricket bat
          </button>
          <button
            type="button"
            onClick={() => setPreview3d('ball')}
            className={`rounded-xl border px-3 py-2 text-sm font-medium transition-colors ${preview3d === 'ball' ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-200 hover:border-stone-300'}`}
          >
            Cricket ball
          </button>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Surface finish</p>
        <div className="grid grid-cols-1 gap-2">
          <button
            type="button"
            onClick={() => setFinishId('pro-polish')}
            className={`rounded-xl border px-3 py-2 text-left text-sm transition-colors ${finishId === 'pro-polish' ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-200 hover:border-stone-300'}`}
          >
            Pro Polish
          </button>
          <button
            type="button"
            onClick={() => setFinishId('match-ready')}
            className={`rounded-xl border px-3 py-2 text-left text-sm transition-colors ${finishId === 'match-ready' ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-200 hover:border-stone-300'}`}
          >
            Match Ready
          </button>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Front Sticker</p>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setStickerId('sticker1')}
            className={`rounded-xl border px-3 py-2 text-sm transition-colors ${stickerId === 'sticker1' ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-200 hover:border-stone-300'}`}
          >
            Sticker 1
          </button>
          <button
            type="button"
            onClick={() => setStickerId('sticker2')}
            className={`rounded-xl border px-3 py-2 text-sm transition-colors ${stickerId === 'sticker2' ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-200 hover:border-stone-300'}`}
          >
            Sticker 2
          </button>
        </div>
      </div>
      
      {preview3d === 'bat' && (
        <>
          <div className="mt-6 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Bottom Sticker</p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setStickerBottom('none')}
                className={`rounded-xl border px-3 py-2 text-xs transition-colors ${stickerBottom === 'none' ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-200 hover:border-stone-300'}`}
              >
                None
              </button>
              <button
                type="button"
                onClick={() => setStickerBottom('sticker1')}
                className={`rounded-xl border px-3 py-2 text-xs transition-colors ${stickerBottom === 'sticker1' ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-200 hover:border-stone-300'}`}
              >
                Sticker 1
              </button>
              <button
                type="button"
                onClick={() => setStickerBottom('sticker2')}
                className={`rounded-xl border px-3 py-2 text-xs transition-colors ${stickerBottom === 'sticker2' ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-200 hover:border-stone-300'}`}
              >
                Sticker 2
              </button>
            </div>
          </div>
          
          <div className="mt-6 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Grip Color</p>
            <div className="grid grid-cols-4 gap-2">
              {['black', 'navy', 'red', 'white'].map((c) => {
                const hex = getColorHex(BAT_HANDLE_GRIP_COLORS, c)
                return (
                  <button
                    key={c}
                    type="button"
                    title={c}
                    onClick={() => setGripColor(c)}
                    className={`h-10 w-10 shrink-0 rounded-full border-2 transition-all ${gripColor === c ? 'scale-110 border-stone-900 shadow-md ring-2 ring-stone-900 ring-offset-2' : 'border-stone-200/50 shadow-sm hover:scale-105 hover:border-stone-400'}`}
                    style={{ backgroundColor: hex }}
                  />
                )
              })}
            </div>
          </div>
          
          <div className="mt-6 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Grip Design</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setGripDesign('standard')}
                className={`rounded-xl border px-3 py-2 text-sm transition-colors ${gripDesign === 'standard' ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-200 hover:border-stone-300'}`}
              >
                Standard
              </button>
              <button
                type="button"
                onClick={() => setGripDesign('premium')}
                className={`rounded-xl border px-3 py-2 text-sm transition-colors ${gripDesign === 'premium' ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-200 hover:border-stone-300'}`}
              >
                Premium
              </button>
            </div>
          </div>
        </>
      )}

      {preview3d === 'ball' && (
        <>
          <div className="mt-6 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Leather Color</p>
            <div className="grid grid-cols-4 gap-2">
              {['dark-red', 'white', 'pink'].map((c) => {
                const hex = getColorHex(BALL_LEATHER_COLORS, c)
                return (
                  <button
                    key={c}
                    type="button"
                    title={c}
                    onClick={() => setBallColor(c)}
                    className={`h-10 w-10 shrink-0 rounded-full border-2 transition-all ${ballColor === c ? 'scale-110 border-stone-900 shadow-md ring-2 ring-stone-900 ring-offset-2' : 'border-stone-200/50 shadow-sm hover:scale-105 hover:border-stone-400'}`}
                    style={{ backgroundColor: hex }}
                  />
                )
              })}
            </div>
          </div>
          
          <div className="mt-6 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Seam Color</p>
            <div className="grid grid-cols-4 gap-2">
              {['ivory', 'red', 'black', 'navy'].map((c) => {
                const hex = getColorHex(SEAM_STITCH_COLORS, c)
                return (
                  <button
                    key={c}
                    type="button"
                    title={c}
                    onClick={() => setSeamColor(c)}
                    className={`h-10 w-10 shrink-0 rounded-full border-2 transition-all ${seamColor === c ? 'scale-110 border-stone-900 shadow-md ring-2 ring-stone-900 ring-offset-2' : 'border-stone-200/50 shadow-sm hover:scale-105 hover:border-stone-400'}`}
                    style={{ backgroundColor: hex }}
                  />
                )
              })}
            </div>
          </div>
        </>
      )}
    </aside>
  )
}
