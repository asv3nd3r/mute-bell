import { Texture } from 'three'

// Begin decoding as soon as a material is created. The first frame waits for
// the actual pixels, including the two mirrored scans used on the water.
const pending = []
export function scan(url, texture = new Texture()) {
  const image = new Image()
  image.decoding = 'async'
  image.src = url
  pending.push(
    image.decode().then(
      () => {
        texture.image = image
        texture.needsUpdate = true
        return texture
      },
      () => null,
    ),
  )
  return texture
}
export async function scansReady() {
  const scans = await Promise.all(pending.splice(0))
  if (scans.includes(null)) throw Error('Could not decode a scene texture')
  return scans
}
