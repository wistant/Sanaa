// Renomme le projet en un seul endroit.
// Usage : npm run rebrand -- "Mon Nom" [--bundle com.moi.monnom] [--tagline "..."]
import { readFileSync, writeFileSync } from 'node:fs'

const args = process.argv.slice(2)
const name = args[0]
if (!name) { console.error('Usage: npm run rebrand -- "Mon Nom" [--bundle com.x.y] [--tagline "..."]'); process.exit(1) }
const opt = (flag) => { const i = args.indexOf(flag); return i > -1 ? args[i + 1] : undefined }

const slug = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const scheme = slug.replace(/-/g, '')
const brand = JSON.parse(readFileSync('design/brand.json', 'utf8'))
Object.assign(brand, { name, slug, scheme })
brand.bundleId = opt('--bundle') ?? `com.example.${scheme}`
if (opt('--tagline') !== undefined) brand.tagline = opt('--tagline')
writeFileSync('design/brand.json', JSON.stringify(brand, null, 2) + '\n')

const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
pkg.name = slug
writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n')

console.log('Marque mise à jour :', brand)
console.log('Pense à : adapter la clé Clerk / PostHog du .env, et le bundleId si tu publies sur les stores.')
