import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { calculateBatPrice, calculateBallPrice } from '../utils/pricing'

const defaultBat = {
  blade: { wood: 'default' },
  sticker: {
    style: 'minimal',
    primaryColorId: 'navy',
    secondaryColorId: 'ivory',
    layers: { front: true, bottom: true, back: false },
    front: { position: [0, 0.35, 0.05], rotation: [0, 0, 0], scale: 0.26 },
    bottom: { position: [0, -0.05, 0.05], rotation: [0, 0, 0], scale: 0.2 },
    back: { position: [0, 0.35, -0.05], rotation: [0, Math.PI, 0], scale: 0.26 },
  },
  grip: { type: 'rubber', colorId: 'black' },
  text: { value: '', position: 'middle', offsetY: 0, colorId: 'ivory' },
  finish: 'matte',
}

const defaultBall = {
  leather: { colorId: 'dark-red', quality: 'standard' },
  seam: { style: 'standard', stitchColorId: 'ivory' },
  logo: {
    enabled: true,
    style: 'stamp',
    colorId: 'ivory',
    position: [0, 0.12, 0.36],
    rotation: [0, 0, 0],
    scale: 0.18,
  },
  finish: 'matte',
}

function mergeDeep(base, patch) {
  if (patch == null) return base
  if (typeof patch !== 'object') return patch
  if (Array.isArray(patch)) return patch
  const out = { ...base }
  for (const [k, v] of Object.entries(patch)) {
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      out[k] = mergeDeep(out[k] ?? {}, v)
    } else {
      out[k] = v
    }
  }
  return out
}

function computePrice(productType, bat, ball) {
  if (productType === 'bat') return calculateBatPrice(bat)
  return calculateBallPrice(ball)
}

export const useCustomizerStore = create(
  persist(
    (set, get) => ({
      productType: 'bat',
      bat: structuredClone(defaultBat),
      ball: structuredClone(defaultBall),
      price: computePrice('bat', structuredClone(defaultBat), structuredClone(defaultBall)),

      setProductType: (productType) => {
        const { bat, ball } = get()
        set({ productType, price: computePrice(productType, bat, ball) })
      },

      updateBat: (patch) => {
        set((s) => {
          const nextBat = mergeDeep(s.bat, patch)
          const nextPrice = computePrice(s.productType, nextBat, s.ball)
          return { bat: nextBat, price: nextPrice }
        })
      },

      updateBall: (patch) => {
        set((s) => {
          const nextBall = mergeDeep(s.ball, patch)
          const nextPrice = computePrice(s.productType, s.bat, nextBall)
          return { ball: nextBall, price: nextPrice }
        })
      },

      resetCurrent: () => {
        set((s) => {
          if (s.productType === 'bat') {
            const bat = structuredClone(defaultBat)
            return { bat, price: computePrice('bat', bat, s.ball) }
          }
          const ball = structuredClone(defaultBall)
          return { ball, price: computePrice('ball', s.bat, ball) }
        })
      },

      resetAll: () => {
        set(() => {
          const bat = structuredClone(defaultBat)
          const ball = structuredClone(defaultBall)
          return { bat, ball, price: computePrice('bat', bat, ball) }
        })
      },
    }),
    {
      name: 'cricket-customizer',
      version: 4,
      partialize: (s) => ({
        productType: s.productType,
        bat: s.bat,
        ball: s.ball,
      }),
      migrate: (persistedState) => {
        // If the user has an older saved config (different schema),
        // drop it and start from the new defaults to prevent blank previews.
        if (
          !persistedState ||
          (persistedState.productType !== 'bat' && persistedState.productType !== 'ball') ||
          !persistedState.bat ||
          !persistedState.ball
        ) {
          return {
            productType: 'bat',
            bat: structuredClone(defaultBat),
            ball: structuredClone(defaultBall),
            price: calculateBatPrice(defaultBat),
          }
        }

        // Basic shape checks; if anything crucial is missing, reset.
        if (!persistedState.bat.blade || !persistedState.bat.grip || !persistedState.bat.sticker || !persistedState.bat.text) {
          return {
            productType: 'bat',
            bat: structuredClone(defaultBat),
            ball: structuredClone(defaultBall),
            price: calculateBatPrice(defaultBat),
          }
        }

        if (!persistedState.ball.leather || !persistedState.ball.seam) {
          return {
            productType: persistedState.productType,
            bat: structuredClone(defaultBat),
            ball: structuredClone(defaultBall),
            price: persistedState.productType === 'bat'
              ? calculateBatPrice(defaultBat)
              : calculateBallPrice(defaultBall),
          }
        }

        // Keep persisted values and recompute price.
        // Also normalize fields that changed between iterations.
        const productType = persistedState.productType
        const bat = persistedState.bat
        const ball = persistedState.ball

        // Backfill fields from the newest schema when old persisted data exists.
        bat.blade = { ...defaultBat.blade, ...(bat.blade ?? {}) }
        bat.sticker = {
          ...defaultBat.sticker,
          ...(bat.sticker ?? {}),
          layers: { ...defaultBat.sticker.layers, ...(bat.sticker?.layers ?? {}) },
          front: { ...defaultBat.sticker.front, ...(bat.sticker?.front ?? {}) },
          bottom: { ...defaultBat.sticker.bottom, ...(bat.sticker?.bottom ?? {}) },
          back: { ...defaultBat.sticker.back, ...(bat.sticker?.back ?? {}) },
        }
        bat.grip = { ...defaultBat.grip, ...(bat.grip ?? {}) }
        bat.text = { ...defaultBat.text, ...(bat.text ?? {}) }
        bat.finish = bat.finish ?? defaultBat.finish

        ball.leather = { ...defaultBall.leather, ...(ball.leather ?? {}) }
        ball.seam = { ...defaultBall.seam, ...(ball.seam ?? {}) }
        ball.logo = {
          ...defaultBall.logo,
          ...(ball.logo ?? {}),
        }
        ball.finish = ball.finish ?? defaultBall.finish

        const price =
          productType === 'bat'
            ? calculateBatPrice(bat)
            : calculateBallPrice(ball)

        return { ...persistedState, price }
      },
      onRehydrateStorage: () => (state) => {
        if (!state) return
        state.price = computePrice(
          state.productType,
          state.bat,
          state.ball,
        )
      },
    },
  ),
)

export function getActiveConfig(state) {
  return state.productType === 'bat' ? state.bat : state.ball
}
