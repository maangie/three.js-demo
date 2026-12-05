// index.html の importmap が CDN から読み込む three の版を、npm の最新版に書き換える。
// GitHub Actions（.github/workflows/update-three.yml）から定期的に動かす。
// 使い方: node scripts/update-three.mjs [版]  （版を省くと npm の最新版）
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs'

const FILE = 'index.html'
const URL_PATTERN = /(cdn\.jsdelivr\.net\/npm\/three@)([^/"]+)(\/)/g

/**
 * npm に問い合わせて three の最新版を返す。
 * @returns {Promise<string>} 最新版（例: '0.187.0'）
 */
const fetchLatest = async () => {
  const res = await fetch('https://registry.npmjs.org/three/latest')
  if (!res.ok) throw new Error(`npm への問い合わせに失敗しました（${res.status}）`)
  return (await res.json()).version
}

/**
 * index.html に書かれた three の版を返す。見つからないときや、複数の版が混ざっているときはエラーにする。
 * @param {string} html index.html の中身
 * @returns {string} いまの版
 */
const currentVersion = (html) => {
  const versions = [...new Set([...html.matchAll(URL_PATTERN)].map((m) => m[2]))]
  if (versions.length !== 1) {
    throw new Error(`index.html の three の版が 1 つに決まりません: ${versions.join(', ') || 'なし'}`)
  }
  return versions[0]
}

/**
 * GitHub Actions で動いているとき、後のステップに渡す値を書き出す。
 * @param {Record<string, string>} outputs 名前と値
 * @returns {void}
 */
const writeOutputs = (outputs) => {
  if (!process.env.GITHUB_OUTPUT) return
  const lines = Object.entries(outputs).map(([key, value]) => `${key}=${value}\n`)
  appendFileSync(process.env.GITHUB_OUTPUT, lines.join(''))
}

const html = readFileSync(FILE, 'utf8')
const current = currentVersion(html)
const latest = process.argv[2] ?? await fetchLatest()

if (current === latest) {
  console.log(`three は最新版の ${latest} です`)
} else {
  writeFileSync(FILE, html.replace(URL_PATTERN, `$1${latest}$3`))
  writeOutputs({ current, latest })
  console.log(`index.html の three を ${current} から ${latest} に書き換えました`)
}
