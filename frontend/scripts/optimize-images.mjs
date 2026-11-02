import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = path.resolve(process.cwd(), '..')
const RAW_ROOT = path.join(ROOT, 'projects')
const OUT_ROOT = path.join(process.cwd(), 'src', 'assets', 'projects')

const folderToSlug = {
  'DIPLOMATIC DISTRICT PROJECT': 'diplomatic-district',
  'DORA AL KARAZ prOJECT': 'dora-al-karaz',
  'GALALA HEIGHTS AIN SOKHNA': 'galala-heights',
  'Mazarine Extension project ( villas - chalets )': 'mazarine-extension',
  "PEOPLE_S PARK NEW ADMINISTRATIVE CAPITAL": 'peoples-park',
  'scala mountain view': 'scala-mountain-view',
  'the vill compound': 'the-vill-compound',
}

const imageExt = /\.(jpe?g|png|webp|tif?f)$/i

for (const [folder, slug] of Object.entries(folderToSlug)) {
  const srcDir = path.join(RAW_ROOT, folder)
  const outDir = path.join(OUT_ROOT, slug)
  fs.mkdirSync(outDir, { recursive: true })

  const files = fs
    .readdirSync(srcDir)
    .filter((f) => imageExt.test(f))
    .sort()

  console.log(`\n${folder} -> ${slug} (${files.length} images)`)
  for (let i = 0; i < files.length; i++) {
    const src = path.join(srcDir, files[i])
    const out = path.join(outDir, `${i + 1}.webp`)
    await sharp(src)
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(out)
    console.log(`  ${files[i]} -> ${i + 1}.webp`)
  }
}

console.log('\nDone.')