import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { FABRICS } from '../data/fabrics'
import { computeGarmentPrice } from '../utils/garmentPricing'

const defaultState = () => ({
  section: 'fabric',
  fabricId: FABRICS[0].id,
  styleId: 'classic',
  accentId: 'standard-buttons',
  monogram: '',
  /** bat/ball = real GLB loaded from /public/assets */
  preview3d: 'bat',
  finishId: 'pro-polish',
  stickerId: 'sticker1',
  stickerBottom: 'none',
  // Ball state
  ballColor: 'dark-red',
  seamColor: 'ivory',
  gripColor: 'black',
  gripDesign: 'standard',
  /** '3d' = Canvas, 'photo' = browse view */
  viewMode: '3d',
})

export const useGarmentStore = create(
  persist(
    (set, get) => ({
      ...defaultState(),
      price: computeGarmentPrice(defaultState()),

      setSection: (section) => set({ section }),

      setPreview3d: (preview3d) => set({ preview3d }),
      setFinishId: (finishId) => set({ finishId }),
      setStickerId: (stickerId) => set({ stickerId }),
      setStickerBottom: (id) => set({ stickerBottom: id }),
      setBallColor: (id) => set({ ballColor: id }),
      setSeamColor: (id) => set({ seamColor: id }),
      setGripColor: (gripColor) => set({ gripColor }),
      setGripDesign: (gripDesign) => set({ gripDesign }),
      setViewMode: (viewMode) => set({ viewMode }),

      setFabricId: (fabricId) =>
        set((s) => {
          const next = { ...s, fabricId }
          return { ...next, price: computeGarmentPrice(next) }
        }),

      setStyleId: (styleId) =>
        set((s) => {
          const next = { ...s, styleId }
          return { ...next, price: computeGarmentPrice(next) }
        }),

      setAccentId: (accentId) =>
        set((s) => {
          const next = { ...s, accentId }
          return { ...next, price: computeGarmentPrice(next) }
        }),

      setMonogram: (monogram) =>
        set((s) => {
          const next = { ...s, monogram }
          return { ...next, price: computeGarmentPrice(next) }
        }),

      reset: () => {
        const base = defaultState()
        set({ ...base, price: computeGarmentPrice(base) })
      },
    }),
    {
      name: 'atelier-garment',
      partialize: (s) => ({
        fabricId: s.fabricId,
        styleId: s.styleId,
        accentId: s.accentId,
        monogram: s.monogram,
        preview3d: s.preview3d,
        finishId: s.finishId,
        stickerId: s.stickerId,
        stickerBottom: s.stickerBottom,
        ballColor: s.ballColor,
        seamColor: s.seamColor,
        gripColor: s.gripColor,
        gripDesign: s.gripDesign,
        viewMode: s.viewMode,
      }),
      merge: (persisted, current) => {
        const next = { ...current, ...(persisted ?? {}) }
        if (!next.preview3d || !['bat', 'ball'].includes(next.preview3d)) next.preview3d = 'bat'
        if (!next.finishId) next.finishId = 'pro-polish'
        if (!next.stickerId) next.stickerId = 'sticker1'
        if (!next.stickerBottom) next.stickerBottom = 'none'
        if (!next.gripColor) next.gripColor = 'black'
        if (!next.gripDesign) next.gripDesign = 'standard'
        if (!next.viewMode) next.viewMode = '3d'
        next.price = computeGarmentPrice(next)
        return next
      },
    },
  ),
)
