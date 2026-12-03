<script setup vapor>
const vCodeHtml = Object.assign(() => {}, {
  getSSRProps: ({ value }) => ({ innerHTML: value }),
})
</script>

<template>
  <div v-code-html="'<b>vapor</b>'"></div>
</template>
