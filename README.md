# Vue Vapor: a custom directive does not give SSR props

Vue `3.6.0-rc.17`, Vapor mode.

`src/Vapor.vue` is a Vapor component. Its custom directive `v-code-html` is a function with a `getSSRProps` hook. The hook returns `{ innerHTML: value }`. The server must render the value inside the `<div>`. The server renders an empty `<div>`.

`src/Vdom.vue` is the same component in VDOM mode. Its directive is an object with the same `getSSRProps` hook. The server renders the value.

## Run

```sh
pnpm i && pnpm repro
```

`repro.js` compiles the components with `vue/compiler-sfc` and renders them with `vue/server-renderer`. It exits with code 1 when the HTML is not as expected.

Output:

```
Vdom: PASS
  expected: <div><b>vdom</b></div>
  actual:   <div><b>vdom</b></div>
Vapor: FAIL
  expected: <div><b>vapor</b></div>
  actual:   <div></div>
FAIL: the Vapor component does not get the SSR props of its directive
```

## Cause

The compiled server code calls `ssrGetDirectiveProps(_ctx, vCodeHtml, value)`. `ssrGetDirectiveProps` calls `getSSRProps` only when the directive is not a function:

```ts
if (typeof dir !== 'function' && dir.getSSRProps) {
```

A Vapor custom directive is always a function (`VaporDirective`). So Vue never calls its `getSSRProps`.

## Fix

Issue: https://github.com/Hebilicious/core/issues/3

Pull request: https://github.com/Hebilicious/core/pull/4 (into the `minor` branch, where the Vapor code is)
