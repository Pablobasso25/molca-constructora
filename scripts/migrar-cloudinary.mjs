// Copia las imágenes de Cloudinary que usa el frontend desde la cuenta vieja a la de MOLCA.
// Cloudinary descarga cada imagen directo de la URL vieja (no pasa por esta PC) y la guarda
// con el mismo public_id. No modifica ningún archivo del proyecto.
//
// Uso (desde la raíz del repo):
//   node scripts/migrar-cloudinary.mjs --dry-run   lista todo y suma el peso, sin subir nada
//   node scripts/migrar-cloudinary.mjs             sube las imágenes
//
// Es seguro volver a correrlo: las que ya existen en la cuenta nueva no se pisan.

import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const OLD_CLOUD = 'da1hje3a1'
const CONCURRENCY = 4
const here = dirname(fileURLToPath(import.meta.url))
const srcDir = join(here, '..', 'client', 'src')
const dryRun = process.argv.includes('--dry-run')

const loadEnv = () => {
  const env = {}
  const text = readFileSync(join(here, '.env.local'), 'utf8')
  for (const line of text.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/)
    if (match) env[match[1]] = match[2].replace(/^["']|["']$/g, '')
  }
  return env
}

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name)
    return statSync(full).isDirectory() ? walk(full) : /\.(jsx?|css)$/.test(name) ? [full] : []
  })

// Saca de cada URL el public_id y arma la URL original, sin transformaciones.
const collectImages = () => {
  const urlPattern = new RegExp(`https://res\\.cloudinary\\.com/${OLD_CLOUD}/image/upload/[^'"\`\\s)]+`, 'g')
  const images = new Map()
  for (const file of walk(srcDir)) {
    const text = readFileSync(file, 'utf8')
    // También rutas relativas con versión, como cloudinary("v123/nombre.jpg") en ServicesSection.
    const relative = [...text.matchAll(/["'`](v\d{8,}\/[^"'`\s${}]+)["'`]/g)].map(
      (match) => `https://res.cloudinary.com/${OLD_CLOUD}/image/upload/${match[1]}`,
    )
    for (const url of [...(text.match(urlPattern) ?? []), ...relative]) {
      if (url.includes('${')) continue // plantilla de código, no una imagen
      let segments = url.split('/upload/')[1].split('/')
      const versionIndex = segments.findIndex((segment) => /^v\d+$/.test(segment))
      if (versionIndex >= 0) segments = segments.slice(versionIndex + 1)
      else while (segments.length > 1 && /^[a-z]{1,3}_[^/]*$/.test(segments[0])) segments.shift()
      const last = segments.pop()
      const dot = last.lastIndexOf('.')
      const publicId = decodeURIComponent([...segments, dot > 0 ? last.slice(0, dot) : last].join('/'))
      const ext = dot > 0 ? last.slice(dot) : ''
      const source = `https://res.cloudinary.com/${OLD_CLOUD}/image/upload/${[...segments, last].join('/')}`
      if (!images.has(publicId)) images.set(publicId, { publicId, source, ext, files: new Set() })
      images.get(publicId).files.add(file.slice(srcDir.length + 1))
    }
  }
  return [...images.values()]
}

const sizeOf = async (image) => {
  const response = await fetch(image.source, { method: 'HEAD' })
  if (!response.ok) throw new Error(`la URL vieja responde ${response.status}`)
  return Number(response.headers.get('content-length') ?? 0)
}

const upload = async (image, env) => {
  const timestamp = Math.floor(Date.now() / 1000)
  const params = { overwrite: 'false', public_id: image.publicId, timestamp: String(timestamp) }
  const toSign = Object.keys(params).sort().map((key) => `${key}=${params[key]}`).join('&')
  const signature = createHash('sha1').update(toSign + env.CLOUDINARY_API_SECRET).digest('hex')
  const form = new FormData()
  form.set('file', image.source)
  form.set('api_key', env.CLOUDINARY_API_KEY)
  form.set('signature', signature)
  for (const [key, value] of Object.entries(params)) form.set(key, value)
  const response = await fetch(`https://api.cloudinary.com/v1_1/${env.CLOUDINARY_CLOUD_NAME}/image/upload`, {
    method: 'POST',
    body: form,
  })
  const body = await response.json()
  if (!response.ok) throw new Error(body?.error?.message ?? `HTTP ${response.status}`)
  return body.existing ? 'existente' : 'subida'
}

const runPool = async (items, worker) => {
  const queue = [...items]
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (queue.length) await worker(queue.shift())
    }),
  )
}

const main = async () => {
  const env = loadEnv()
  const missing = ['CLOUDINARY_CLOUD_NAME', 'CLOUDINARY_API_KEY', 'CLOUDINARY_API_SECRET'].filter((key) => !env[key])
  if (missing.length) throw new Error(`Faltan variables en scripts/.env.local: ${missing.join(', ')}`)
  if (env.CLOUDINARY_CLOUD_NAME === OLD_CLOUD) throw new Error('El cloud name es el de la cuenta vieja: tiene que ser el de MOLCA.')

  const images = collectImages()
  console.log(`Imágenes distintas encontradas: ${images.length}`)
  console.log(`Destino: ${env.CLOUDINARY_CLOUD_NAME}${dryRun ? ' (dry-run, no se sube nada)' : ''}\n`)

  const results = { ok: 0, existentes: 0, fallidas: [] }
  let totalBytes = 0

  await runPool(images, async (image) => {
    try {
      if (dryRun) {
        const bytes = await sizeOf(image)
        totalBytes += bytes
        results.ok += 1
        console.log(`  ${image.publicId}${image.ext}  ${(bytes / 1024).toFixed(0)} KB`)
      } else {
        const status = await upload(image, env)
        results[status === 'subida' ? 'ok' : 'existentes'] += 1
        console.log(`  [${status}] ${image.publicId}`)
      }
    } catch (error) {
      results.fallidas.push({ image, message: error.message })
      console.log(`  [ERROR] ${image.publicId}: ${error.message}`)
    }
  })

  console.log('\n--- Resumen ---')
  if (dryRun) console.log(`Peso total aproximado: ${(totalBytes / 1024 / 1024).toFixed(1)} MB`)
  console.log(`${dryRun ? 'Listas para subir' : 'Subidas'}: ${results.ok}`)
  if (!dryRun) console.log(`Ya existían: ${results.existentes}`)
  console.log(`Con error: ${results.fallidas.length}`)
  for (const { image, message } of results.fallidas) {
    console.log(`  - ${image.publicId} (${[...image.files].join(', ')}): ${message}`)
  }
  if (results.fallidas.length) process.exitCode = 1
}

main().catch((error) => {
  console.error(error.message)
  process.exit(1)
})
