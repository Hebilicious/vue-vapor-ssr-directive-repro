<script setup>
const vCodeHtml = {
  getSSRProps: ({ value }) => ({ innerHTML: value }),
}
</script>

<template>
  <div v-code-html="'<b>vdom</b>'"></div>
</template>
