/**
 * Optimize curated photography into project-assets/optimized (WebP)
 * and copy into src/assets/photography for Vite imports.
 */
import sharp from 'sharp'
import fs from 'fs'
import path from 'path'

const root = path.resolve('C:/Users/4DiN/Desktop/twelve-trees-3d')
const srcDir = path.join(root, 'project-assets/photography')
const outDir = path.join(root, 'project-assets/optimized')
const viteDir = path.join(root, 'src/assets/photography')

fs.mkdirSync(outDir, { recursive: true })
fs.mkdirSync(viteDir, { recursive: true })

/** @type {{ id: string, file: string, maxW: number, quality: number, note: string }[]} */
const slots = [
  {
    id: 'hero-opening',
    file: '4.png',
    maxW: 2400,
    quality: 78,
    note: 'Signature hero — open-plan living & dining with sculptural pillars',
  },
  {
    id: 'signature-continuation',
    file: '1.png',
    maxW: 2000,
    quality: 78,
    note: 'Signature continuation — dining nook with lattice and botanical panels',
  },
  {
    id: 'residential',
    file: 'WhatsApp Image 2024-07-21 at 2.06.08 AM (2).jpeg',
    maxW: 2000,
    quality: 80,
    note: 'Residential chapter — bedroom with fluted walls and custom desk',
  },
  {
    id: 'commercial',
    file: 'IMG_5353.JPG',
    maxW: 2000,
    quality: 80,
    note: 'Commercial chapter — boutique reception with green sofa',
  },
  {
    id: 'materials',
    file: 'WhatsApp Image 2024-08-10 at 10.31.52 PM (2).jpeg',
    maxW: 1600,
    quality: 80,
    note: 'Philosophy / materials — cane-panel wardrobe craft detail',
  },
  {
    id: 'craft',
    file: '07 (1).png',
    maxW: 1600,
    quality: 78,
    note: 'Craft section — fluted media wall and illuminated display cabinet',
  },
  {
    id: 'work-signature',
    file: '2.png',
    maxW: 1800,
    quality: 78,
    note: 'Work index plate A — calm living room with fluted wall',
  },
  {
    id: 'work-commercial',
    file: 'IMG_5343.JPG',
    maxW: 1800,
    quality: 80,
    note: 'Work index plate B — commercial suite with glass partitions',
  },
  {
    id: 'work-residential',
    file: 'WhatsApp Image 2024-06-19 at 1.43.22 PM.jpeg',
    maxW: 1800,
    quality: 80,
    note: 'Work index plate C — bedroom with city outlook',
  },
]

const manifest = []

for (const slot of slots) {
  const input = path.join(srcDir, slot.file)
  if (!fs.existsSync(input)) {
    console.error('MISSING', slot.file)
    process.exitCode = 1
    continue
  }

  const outName = `${slot.id}.webp`
  const outPath = path.join(outDir, outName)
  const vitePath = path.join(viteDir, outName)

  const meta = await sharp(input).rotate().metadata()
  const pipeline = sharp(input)
    .rotate()
    .resize({
      width: slot.maxW,
      withoutEnlargement: true,
      fit: 'inside',
    })
    .webp({ quality: slot.quality, effort: 4 })

  const info = await pipeline.toFile(outPath)
  fs.copyFileSync(outPath, vitePath)

  const entry = {
    id: slot.id,
    source: slot.file,
    output: outName,
    note: slot.note,
    original: { width: meta.width, height: meta.height },
    optimized: { width: info.width, height: info.height, bytes: info.size },
  }
  manifest.push(entry)
  console.log(
    `${slot.id}: ${meta.width}x${meta.height} → ${info.width}x${info.height} (${Math.round(info.size / 1024)} KB)`,
  )
}

fs.writeFileSync(
  path.join(outDir, 'manifest.json'),
  JSON.stringify(manifest, null, 2),
)
fs.writeFileSync(
  path.join(outDir, 'README.md'),
  `# Optimized photography

Curated WebP exports for Twelve Trees Elements site use.

| ID | Use |
|----|-----|
${manifest.map((m) => `| \`${m.id}\` | ${m.note} |`).join('\n')}

Source originals remain in \`project-assets/photography/\`.
Site imports live under \`src/assets/photography/\`.
`,
)

console.log('\nWrote', manifest.length, 'assets + manifest.json')
