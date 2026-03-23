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
    console.log('nodes:', json.nodes?.map((n) => ({ name: n.name, mesh: n.mesh })))
    console.log('meshes:', json.meshes?.map((m, i) => ({ i, name: m.name, primitives: m.primitives?.length })))
    console.log('materials:', json.materials?.map((m, i) => ({ i, name: m.name })))
    break
  }
  o += 8 + len
}
