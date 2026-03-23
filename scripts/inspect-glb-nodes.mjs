import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const name = process.argv[2] || 'cricket_bat.glb'
const file = path.join(__dirname, '../public/models', name)
const b = fs.readFileSync(file)
let o = 12
while (o < b.length) {
  const len = b.readUInt32LE(o)
  const type = b.toString('ascii', o + 4, o + 8)
  const data = b.subarray(o + 8, o + 8 + len)
  if (type === 'JSON') {
    const json = JSON.parse(data.toString())
    const nodes = json.nodes || []
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i]
      console.log(i, n.name, 'children', n.children, 'mesh', n.mesh, 'matrix', n.matrix?.slice?.(0, 4))
    }
    console.log('scenes', json.scenes)
    break
  }
  o += 8 + len
}
