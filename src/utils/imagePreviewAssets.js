/**
 * Photo preview reads files from `public/images/` (on disk: `public/images/...`).
 * Vite copies `public/` to the build root; URLs must use `import.meta.env.BASE_URL`
 * so paths work when the app is hosted under a subpath (e.g. GitHub Pages).
 *
 * For a realistic look, replace these with your own PNG/JPG/WebP names and files,
 * e.g. save `my_bat.png` in `public/images/` and set `batFile` to `images/my_bat.png`.
 */
function publicAsset(pathFromPublic) {
  const path = pathFromPublic.replace(/^\/+/, '')
  const base = import.meta.env.BASE_URL ?? '/'
  return `${base}${path}`
}

/** Change these filenames to match what you drop into `public/images/`. */
const batFile = 'images/bat_base_user.png'
const ballFile = 'images/ball_base_user.png'

export const IMAGE_PREVIEW_ASSETS = {
  batBase: publicAsset(batFile),
  ballBase: publicAsset(ballFile),
}
