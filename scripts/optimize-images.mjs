import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"

const root = path.resolve(import.meta.dirname, "..")
const srcDir = "/tmp/fal-src"
const outDir = path.join(root, "public/images/fal")
const imageDir = path.join(root, "public/images")

const files = [
  ["hero-bahia-malaga.jpg", 2400],
  ["tour-manglares-lancha.jpg", 1600],
  ["tour-manglares-kayak.jpg", 1600],
  ["tour-plancton-luminoso.jpg", 1600],
  ["tour-cascada-la-sierpe.jpg", 1600],
  ["tour-aves-selva.jpg", 1600],
  ["tour-ballenas.jpg", 1600],
  ["tour-surf-ladrilleros.jpg", 1600],
  ["tour-ranas-venenosas.jpg", 1600],
  ["tour-caminata-acantilados.jpg", 1600],
  ["cultura-artesanias-viche.jpg", 1600],
  ["destino-juanchaco-ladrilleros.jpg", 1600],
  ["destino-isla-gorgona.jpg", 1600],
  ["cultura-musica-marimba.jpg", 1600],
  ["cultura-gastronomia.jpg", 1600],
]

function isBackground(r, g, b) {
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const light = (max + min) / 2
  const sat = max === 0 ? 0 : (max - min) / max
  return light > 232 && sat < 0.14
}

async function transparentLogo() {
  const source = path.join(imageDir, "logo.png")
  const { data, info } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width, height } = info
  const buf = Buffer.from(data)

  for (let i = 0; i < buf.length; i += 4) {
    const r = buf[i]
    const g = buf[i + 1]
    const b = buf[i + 2]
    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    const sat = max === 0 ? 0 : (max - min) / max
    const light = (max + min) / 2
    if (isBackground(r, g, b) || (light > 206 && sat < 0.28)) buf[i + 3] = 0
  }

  const columnInk = new Array(width).fill(0)
  let minX = width
  let minY = height
  let maxX = 0
  let maxY = 0
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const a = buf[(y * width + x) * 4 + 3]
      if (a > 20) {
        columnInk[x]++
        if (x < minX) minX = x
        if (y < minY) minY = y
        if (x > maxX) maxX = x
        if (y > maxY) maxY = y
      }
    }
  }

  const pad = 8
  const crop = {
    left: Math.max(0, minX - pad),
    top: Math.max(0, minY - pad),
    width: Math.min(width, maxX - minX + 1 + pad * 2),
    height: Math.min(height, maxY - minY + 1 + pad * 2),
  }

  // El ave termina donde empieza la L: la primera columna, pasada la cabeza,
  // cuyo píxel superior llega a la banda alta del wordmark.
  const topBand = minY + Math.round((maxY - minY) * 0.12)
  const scanFrom = minX + Math.round((maxX - minX) * 0.36)
  let valley = scanFrom
  for (let x = scanFrom; x <= maxX; x++) {
    let top = height
    for (let y = 0; y < height; y++) {
      if (buf[(y * width + x) * 4 + 3] > 20) {
        top = y
        break
      }
    }
    if (top <= topBand) {
      valley = x - 2
      break
    }
  }

  const base = await sharp(buf, { raw: { width, height, channels: 4 } }).png().toBuffer()

  const logoLm = sharp(base).extract(crop).png()
  const lmPng = await logoLm.toBuffer()
  await writeFile(path.join(imageDir, "logo-lm.png"), lmPng)
  await sharp(lmPng).webp({ quality: 82, alphaQuality: 90 }).toFile(path.join(imageDir, "logo-lm.webp"))

  const birdWidth = Math.max(1, valley - minX + pad)
  const bird = {
    left: Math.max(0, minX - pad),
    top: Math.max(0, minY - pad),
    width: birdWidth,
    height: crop.height,
  }
  const avePng = await sharp(base).extract(bird).png().toBuffer()
  await writeFile(path.join(imageDir, "logo-ave.png"), avePng)
  await sharp(avePng).webp({ quality: 82, alphaQuality: 90 }).toFile(path.join(imageDir, "logo-ave.webp"))

  const birdMeta = await sharp(avePng).metadata()
  const iconSize = 512
  const inner = Math.round(iconSize * 0.72)
  const resizedBird = await sharp(avePng)
    .resize({ width: inner, height: inner, fit: "inside" })
    .png()
    .toBuffer()
  await sharp({
    create: { width: iconSize, height: iconSize, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([{ input: resizedBird, gravity: "centre" }])
    .png()
    .toFile(path.join(root, "app/icon.png"))

  const apple = 180
  const appleInner = Math.round(apple * 0.68)
  const appleBird = await sharp(avePng)
    .resize({ width: appleInner, height: appleInner, fit: "inside" })
    .png()
    .toBuffer()
  await sharp({
    create: { width: apple, height: apple, channels: 4, background: "#F7F3EC" },
  })
    .composite([{ input: appleBird, gravity: "centre" }])
    .png()
    .toFile(path.join(root, "app/apple-icon.png"))

  const lmMeta = await sharp(lmPng).metadata()
  console.log("logo-lm", lmMeta.width, lmMeta.height)
  console.log("logo-ave", birdMeta.width, birdMeta.height, "valley", valley)
}

async function photos() {
  await mkdir(outDir, { recursive: true })
  for (const [name, maxWidth] of files) {
    const input = path.join(srcDir, name)
    const jpg = path.join(outDir, name)
    const webp = path.join(outDir, name.replace(/\.jpg$/, ".webp"))
    const pipeline = sharp(input).rotate().resize({ width: maxWidth, withoutEnlargement: true })
    await pipeline.clone().jpeg({ quality: 80, mozjpeg: true }).toFile(jpg)
    await pipeline.webp({ quality: 78 }).toFile(webp)
    const meta = await sharp(jpg).metadata()
    console.log(name, meta.width, meta.height, meta.size)
  }

  const hero = path.join(srcDir, "hero-bahia-malaga.jpg")
  const heroMeta = await sharp(hero).metadata()
  const srcW = heroMeta.width
  const srcH = heroMeta.height
  const targetRatio = 1200 / 630
  const focalX = Math.round(srcW * 0.6)
  let cropW = Math.min(srcW, Math.round((srcH * targetRatio)))
  let cropH = Math.round(cropW / targetRatio)
  if (cropH > srcH) {
    cropH = srcH
    cropW = Math.round(cropH * targetRatio)
  }
  let left = Math.round(focalX - cropW / 2)
  left = Math.max(0, Math.min(left, srcW - cropW))
  const top = Math.max(0, Math.round((srcH - cropH) / 2))
  await sharp(hero)
    .extract({ left, top, width: cropW, height: cropH })
    .resize(1200, 630)
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(path.join(imageDir, "og-bahia-malaga.jpg"))
  console.log("og", { left, top, cropW, cropH })
}

await photos()
await transparentLogo()
console.log("done", Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(90000))
