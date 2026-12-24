import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const homeDir = path.join(root, 'public', 'images', 'home')
const catalogDir = path.join(root, 'public', 'images', 'catalog')
fs.mkdirSync(homeDir, { recursive: true })
fs.mkdirSync(catalogDir, { recursive: true })

const homeAssets = {
  'hero-main.jpg':
    'https://contents.mediadecathlon.com/s1528691/k$e34b2ca09b6568cc47cbcdec5bbe3a9b/defaut.jpg?format=auto&f=1920x0',
  'hero-deals.jpg':
    'https://contents.mediadecathlon.com/p2447485/k$dd5e5c8dacb4e4f3220cb6c95e4b3035/defaut.jpg?format=auto&f=960x0',
  'hero-winter.jpg':
    'https://contents.mediadecathlon.com/s1504540/k$78d660556c844a975727d1cf2dfaf933/defaut.jpg?format=auto&f=960x0',
  'highlight-winter.jpg':
    'https://contents.mediadecathlon.com/s1504004/k$419fd930ebf28dbc2e312b46089dc94e/defaut.jpg?format=auto&f=969x0',
  'highlight-rain.jpg':
    'https://contents.mediadecathlon.com/s1498495/k$e3fb7393d9132d8b1b4ae128edc8489e/defaut.jpg?format=auto&f=969x0',
  'highlight-newyear.jpg':
    'https://contents.mediadecathlon.com/p2584157/k$5a30ac265bde3bb56cdf9460eba3d100/8051x0/4026pt2947/8051xcr4847/2584157_default.jpg?format=auto&f=969x0',
  'layered.jpg':
    'https://contents.mediadecathlon.com/p2707939/k$b0c79caff5f1969bfc354a9176608a3a/defaut.jpg?format=auto&f=1920x0',
  'waterproof-1.jpg':
    'https://contents.mediadecathlon.com/s1498495/k$e3fb7393d9132d8b1b4ae128edc8489e/defaut.jpg?format=auto&f=969x0',
  'waterproof-2.jpg':
    'https://contents.mediadecathlon.com/p2907617/k$d182c8f2864401ec0cd5a9861e0ee0d1/picture.jpg?format=auto&f=640x0',
  'waterproof-3.jpg':
    'https://contents.mediadecathlon.com/p2715737/k$486b5fd2ea21d43c63441f59a5ad44cb/defaut.jpg?format=auto&f=800x0',
  'discover-bags.jpg':
    'https://contents.mediadecathlon.com/s1498496/k$2f0a195dc2abc13f1f11c1b1784b11ad/defaut.jpg?format=auto&f=969x0',
  'discover-socks.jpg':
    'https://contents.mediadecathlon.com/s1498494/k$da648d064d74f603a4852a5c20f66005/defaut.jpg?format=auto&f=969x0',
  'discover-umbrella.jpg':
    'https://contents.mediadecathlon.com/s1498495/k$e3fb7393d9132d8b1b4ae128edc8489e/defaut.jpg?format=auto&f=969x0',
  'discover-bottle.jpg':
    'https://contents.mediadecathlon.com/s1498493/k$33f9b56d025e32e61188eb2d2e86c688/defaut.jpg?format=auto&f=969x0',
  'app-big.jpg':
    'https://contents.mediadecathlon.com/s1487410/k$b9187169de80dc03adbbff596c294057/defaut.jpg?format=auto&f=800x0',
  'app-small.jpg':
    'https://contents.mediadecathlon.com/p2864049/k$b731865289627860cbe4b147fd8831a0/defaut.jpg?format=auto&f=400x0',
}

function isImage(buf) {
  if (buf.length < 12) return false
  if (buf[0] === 0xff && buf[1] === 0xd8) return true
  if (buf[0] === 0x89 && buf[1] === 0x50) return true
  if (buf.toString('ascii', 0, 4) === 'RIFF') return true
  if (buf.toString('ascii', 0, 4) === '<svg' || buf.toString('utf8', 0, 5) === '<?xml') return true
  return false
}

async function download(url, dest) {
  if (fs.existsSync(dest) && fs.statSync(dest).size > 100) return 'skip'
  const candidates = [url]
  const bare = url.split('?')[0]
  if (bare !== url) candidates.push(bare)
  let lastError = `download failed ${url}`
  for (const candidate of candidates) {
    const res = await fetch(candidate, { headers: { 'User-Agent': 'Mozilla/5.0' } })
    if (!res.ok) {
      lastError = `${res.status} ${candidate}`
      continue
    }
    const buf = Buffer.from(await res.arrayBuffer())
    if (!isImage(buf) || buf.length < 1000) {
      lastError = `not image ${candidate}`
      continue
    }
    fs.writeFileSync(dest, buf)
    return 'ok'
  }
  throw new Error(lastError)
}

for (const [name, url] of Object.entries(homeAssets)) {
  try {
    const status = await download(url, path.join(homeDir, name))
    console.log(status, name)
  } catch (error) {
    console.error('fail', name, error.message)
  }
}

const products = JSON.parse(fs.readFileSync(path.join(root, 'server-api', 'data', 'products.json'), 'utf8'))
const limit = Number(process.env.IMAGE_LIMIT || 0)
const urls = [...new Set(products.map((p) => p.imageUrl).filter(Boolean))]
const selected = limit > 0 ? urls.slice(0, limit) : urls
console.log('catalog images', selected.length)

function catalogName(url) {
  try {
    const parsed = new URL(url)
    const id = parsed.pathname.split('/').filter(Boolean)[0] || 'img'
    return `${id}.jpg`
  } catch {
    return 'img.jpg'
  }
}

let ok = 0
let fail = 0
const concurrency = 8
let index = 0
async function worker() {
  while (index < selected.length) {
    const current = selected[index]
    index += 1
    const dest = path.join(catalogDir, catalogName(current))
    try {
      await download(current, dest)
      ok += 1
    } catch {
      fail += 1
    }
    if ((ok + fail) % 100 === 0) console.log('progress', ok + fail, 'ok', ok, 'fail', fail)
  }
}
await Promise.all(Array.from({ length: concurrency }, () => worker()))
console.log('done catalog', { ok, fail })
