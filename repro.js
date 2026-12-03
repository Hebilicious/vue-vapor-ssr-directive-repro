// Renders src/Vapor.vue and src/Vdom.vue on the server.
// Both use a custom directive with getSSRProps that sets innerHTML.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { compileScript, parse } from 'vue/compiler-sfc'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'

async function render(name) {
  const { descriptor } = parse(readFileSync(`src/${name}.vue`, 'utf8'))
  const { content } = compileScript(descriptor, {
    id: name,
    inlineTemplate: true,
    templateOptions: { ssr: true },
  })
  const file = `out/${name}.server.js`
  writeFileSync(file, content)
  const { default: component } = await import(`./${file}`)
  return renderToString(createSSRApp(component))
}

mkdirSync('out', { recursive: true })

const cases = [
  { name: 'Vdom', expected: '<div><b>vdom</b></div>' },
  { name: 'Vapor', expected: '<div><b>vapor</b></div>' },
]
let failed = false
for (const { name, expected } of cases) {
  const actual = await render(name)
  const ok = actual === expected
  failed ||= !ok
  console.log(`${name}: ${ok ? 'PASS' : 'FAIL'}`)
  console.log(`  expected: ${expected}`)
  console.log(`  actual:   ${actual}`)
}
if (failed) {
  console.log('FAIL: the Vapor component does not get the SSR props of its directive')
  process.exit(1)
}
console.log('PASS')
