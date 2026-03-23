# Runtime 3D assets

The app loads these URLs (see `src/components/canvas/glbPaths.js`):

- `cricket_bat.glb`, `cricket_ball.glb`
- `textures/*.jpg` (wood, normals, leather, grip)
- `stickers/*.png`

If the 3D view is blank or shows “Preview failed”, these files are missing. Restore them by re-running the project setup script in the repo root, or download GLBs from [solo-3d-cricket-game-r3f](https://github.com/Lakshay-Jain-1/solo-3d-cricket-game-r3f) (`public/bat.glb` → `cricket_bat.glb`, `public/ball.glb` → `cricket_ball.glb`).
