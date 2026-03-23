// PBR texture URLs (Poly Haven CC0) for MeshStandardMaterial on GLB surfaces.
// These use Poly Haven (CC0) assets via dl.polyhaven.org.

// 1k keeps first paint fast; bump to 4k only if you need extra sharpness.
const tex = (format, size, asset, file) =>
  `https://dl.polyhaven.org/file/ph-assets/Textures/${format}/${size}/${asset}/${file}`

export const TEXTURES = {
  roughWood: {
    diff: tex('jpg', '1k', 'rough_wood', 'rough_wood_diff_1k.jpg'),
    normal: tex('png', '1k', 'rough_wood', 'rough_wood_nor_gl_1k.png'),
    rough: tex('png', '1k', 'rough_wood', 'rough_wood_rough_1k.png'),
  },
  willow: {
    diff: tex('jpg', '1k', 'bark_willow', 'bark_willow_diff_1k.jpg'),
    normal: tex('png', '1k', 'bark_willow', 'bark_willow_nor_gl_1k.png'),
    rough: tex('png', '1k', 'bark_willow', 'bark_willow_rough_1k.png'),
  },
  fineGrainNormal: {
    normal: tex('png', '1k', 'fine_grained_wood', 'fine_grained_wood_nor_gl_1k.png'),
  },

  leatherRed03: {
    diff: tex('jpg', '1k', 'leather_red_03', 'leather_red_03_diff_1k.jpg'),
    normal: tex('png', '1k', 'leather_red_03', 'leather_red_03_nor_gl_1k.png'),
    rough: tex('png', '1k', 'leather_red_03', 'leather_red_03_rough_1k.png'),
  },
  leatherWhite: {
    diff: tex('jpg', '1k', 'leather_white', 'leather_white_diff_1k.jpg'),
    normal: tex('png', '1k', 'leather_white', 'leather_white_nor_gl_1k.png'),
    rough: tex('png', '1k', 'leather_white', 'leather_white_rough_1k.png'),
  },

  rubber: {
    diff: tex('jpg', '1k', 'rubber_tiles', 'rubber_tiles_diff_1k.jpg'),
    normal: tex('png', '1k', 'rubber_tiles', 'rubber_tiles_nor_gl_1k.png'),
    rough: tex('png', '1k', 'rubber_tiles', 'rubber_tiles_rough_1k.png'),
  },

  premiumRubber: {
    diff: tex('jpg', '1k', 'rubberized_track', 'rubberized_track_diff_1k.jpg'),
    normal: tex('png', '1k', 'rubberized_track', 'rubberized_track_nor_gl_1k.png'),
    rough: tex('png', '1k', 'rubberized_track', 'rubberized_track_rough_1k.png'),
  },
}

