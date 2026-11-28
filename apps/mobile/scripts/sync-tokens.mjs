// Génère le bloc @theme (couleurs) de global.css depuis design/tokens.json.
// Usage : npm run tokens
import { readFileSync, writeFileSync } from 'node:fs'

const tokens = JSON.parse(readFileSync('design/tokens.json', 'utf8'))
const kebab = (s) => s.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase())

const lines = Object.entries(tokens.colors).map(([k, v]) => `    --color-${kebab(k)}: ${v};`)
const block = `    /* tokens:start (généré par scripts/sync-tokens.mjs, ne pas éditer ici) */\n${lines.join('\n')}\n    /* tokens:end */`

const css = readFileSync('global.css', 'utf8')
const re = /    \/\* tokens:start[\s\S]*?\/\* tokens:end \*\//
if (!re.test(css)) throw new Error('Marqueurs tokens:start / tokens:end introuvables dans global.css')
writeFileSync('global.css', css.replace(re, block))
console.log(`global.css synchronisé (${lines.length} couleurs)`)
