import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const dataFile = path.join(root, 'src', 'data', 'projects.js')
const assetsRoot = path.join(root, 'src', 'assets', 'projects')

const text = fs.readFileSync(dataFile, 'utf8')
const slugMatches = [...text.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1])

const unique = new Set(slugMatches)
const duplicateSlugs = slugMatches.filter((s, i) => slugMatches.indexOf(s) !== i)

let ok = true
const errors = []

if (duplicateSlugs.length > 0) {
  ok = false
  errors.push(`Duplicate slugs: ${[...new Set(duplicateSlugs)].join(', ')}`)
}

if (slugMatches.length !== 7) {
  ok = false
  errors.push(`Expected 7 projects, found ${slugMatches.length}`)
}

const expectedSlugs = [
  'diplomatic-district',
  'dora-al-karaz',
  'galala-heights',
  'mazarine-extension',
  'peoples-park',
  'scala-mountain-view',
  'the-vill-compound',
]

for (const slug of expectedSlugs) {
  const dir = path.join(assetsRoot, slug)
  if (!fs.existsSync(dir)) {
    ok = false
    errors.push(`Missing directory for slug: ${slug}`)
    continue
  }
  for (const n of [1, 2, 3]) {
    const file = path.join(dir, `${n}.webp`)
    if (!fs.existsSync(file)) {
      ok = false
      errors.push(`Missing image: ${slug}/${n}.webp`)
    }
  }
}

// Ensure every slug in data is expected
for (const slug of slugMatches) {
  if (!expectedSlugs.includes(slug)) {
    ok = false
    errors.push(`Unexpected slug in data: ${slug}`)
  }
}

console.log(`Slugs found (${slugMatches.length}): ${slugMatches.join(', ')}`)
console.log(`Unique slugs: ${unique.size}`)

if (ok) {
  console.log('VERIFY: PASS - all image files exist and all slugs are unique.')
} else {
  console.log('VERIFY: FAIL')
  for (const e of errors) console.log(`  - ${e}`)
  process.exit(1)
}