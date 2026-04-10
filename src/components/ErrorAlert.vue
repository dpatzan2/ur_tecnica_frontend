<script setup lang="ts">
defineProps<{
  message: string
}>()
</script>

<template>
  <div
    class="mb-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
    role="alert"
  >
    {{ message }}
  </div>
</template>
