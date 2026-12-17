import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'

const output = 'docs/.vuepress/dist/'
const read = path => readFileSync(output + path, 'utf8')

test('the guide and the deep link work below /manual/', () => {
  assert.match(read('index.html'), /href="\/manual\/guide\/"/)
  assert.match(read('guide/index.html'), /href="\/manual\/guide\/junction.html"/)
  assert.match(read('guide/junction.html'), /Record any missing arrows/)
})
test('all generated asset URLs resolve inside the mounted directory', () => {
  for (const page of ['index.html', 'guide/index.html', 'guide/junction.html', '404.html']) {
    const urls = [...read(page).matchAll(/(?:href|src)="([^"]+\.(?:css|js))"/g)]
    assert.ok(urls.length >= 2, page)
    for (const [, url] of urls) {
      assert.ok(url.startsWith('/manual/assets/'), url)
      assert.ok(existsSync(output + url.slice('/manual/'.length)), url)
    }
  }
})
test('an independent error document is generated', () => {
  assert.match(read('404.html'), /404/)
  assert.notEqual(read('404.html'), read('index.html'))
})
