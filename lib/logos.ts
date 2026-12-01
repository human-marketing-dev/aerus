import 'server-only'
import { cache } from 'react'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

// Logos de marcas (métodos de pago): quita el margen transparente de cada imagen y calcula
// un tamaño que haga que todos se vean igual de grandes, sin importar cómo se subieron.
//
// Los logos suelen llegar como un cuadrado con mucho aire alrededor (p. ej. 300×300 con el
// logo ocupando 210×26). Sin recortar, en un recuadro fijo cada logo se ve diminuto y los
// alargados casi desaparecen. Aquí:
//   1. Se mide la caja del contenido (píxeles no transparentes) con sharp.
//   2. En imágenes de Sanity se recorta desde la URL (`rect=`), sin tocar el archivo subido.
//   3. Se calcula ancho/alto con "área constante": un logo alargado queda más ancho y bajito,
//      uno cuadrado más alto y angosto, y visualmente pesan lo mismo.

export type LogoFit = {
  src: string
  /** Tamaño de presentación en escritorio, en px. */
  width: number
  height: number
}

const AREA = 5000   // área visual objetivo de cada logo (px²)
const MAX_H = 60
const MAX_W = 180
const MARGEN = 0.04 // aire que se deja alrededor del contenido recortado (proporción)

const SANITY_RE = /^(https:\/\/cdn\.sanity\.io\/images\/[^?]+-(\d+)x(\d+)\.\w+)(?:\?(.*))?$/

type Box = { left: number; top: number; width: number; height: number }

/** Caja del contenido no transparente de una imagen. */
async function contentBox(buf: Buffer): Promise<Box & { imgW: number; imgH: number }> {
  const meta = await sharp(buf).metadata()
  const { info } = await sharp(buf).trim({ threshold: 10 }).toBuffer({ resolveWithObject: true })
  return {
    left: -(info.trimOffsetLeft ?? 0),
    top: -(info.trimOffsetTop ?? 0),
    width: info.width,
    height: info.height,
    imgW: meta.width ?? info.width,
    imgH: meta.height ?? info.height,
  }
}

/** Agranda la caja un poco (sin salirse de la imagen) para no cortar el borde del logo. */
function conMargen(b: Box, imgW: number, imgH: number): Box {
  const m = Math.round(Math.max(b.width, b.height) * MARGEN)
  const left = Math.max(0, b.left - m)
  const top = Math.max(0, b.top - m)
  return {
    left, top,
    width: Math.min(imgW, b.left + b.width + m) - left,
    height: Math.min(imgH, b.top + b.height + m) - top,
  }
}

function tamano(ratio: number) {
  let h = Math.min(MAX_H, Math.sqrt(AREA / ratio))
  let w = h * ratio
  if (w > MAX_W) { w = MAX_W; h = w / ratio }
  return { width: Math.round(w), height: Math.round(h) }
}

async function medir(src: string): Promise<LogoFit> {
  const sanity = SANITY_RE.exec(src)
  if (sanity) {
    const [, base, w, h, query = ''] = sanity
    const origW = Number(w)
    const origH = Number(h)
    // Si en Sanity ya se recortó a mano, se respeta ese recorte
    if (/(^|&)rect=/.test(query)) {
      const [, , , rw, rh] = /rect=(\d+),(\d+),(\d+),(\d+)/.exec(query) ?? []
      return { src, ...tamano(rw && rh ? Number(rw) / Number(rh) : origW / origH) }
    }
    // Las URLs de Sanity son inmutables (llevan el hash del archivo): se cachean para siempre
    const res = await fetch(`${base}?w=600&fm=png`, { cache: 'force-cache' })
    if (!res.ok) throw new Error(`logo ${res.status}`)
    const box = await contentBox(Buffer.from(await res.arrayBuffer()))
    // La versión medida puede estar escalada: se regresa a píxeles del archivo original
    const s = origW / box.imgW
    const b = conMargen(box, box.imgW, box.imgH)
    const rect = [b.left * s, b.top * s, b.width * s, b.height * s].map(Math.round)
    rect[2] = Math.min(rect[2], origW - rect[0])
    rect[3] = Math.min(rect[3], origH - rect[1])
    return {
      src: `${base}?rect=${rect.join(',')}&w=480&q=90&fit=max&auto=format`,
      ...tamano(rect[2] / rect[3]),
    }
  }
  // Archivo local en public/ (respaldo cuando no hay contenido en Sanity). Ya están recortados;
  // se mide igual por si se agrega uno nuevo con margen.
  if (src.startsWith('/')) {
    const box = await contentBox(await readFile(join(process.cwd(), 'public', src)))
    const b = conMargen(box, box.imgW, box.imgH)
    return { src, ...tamano(b.width / b.height) }
  }
  return { src, ...tamano(2.5) }
}

/** Recorte y tamaño de un logo. Si algo falla, se usa la imagen tal cual con un tamaño medio. */
export const ajustarLogo = cache(async (src: string): Promise<LogoFit> => {
  try {
    return await medir(src)
  } catch (e) {
    console.warn('[logos] no se pudo medir', src, e)
    return { src, ...tamano(2.5) }
  }
})
