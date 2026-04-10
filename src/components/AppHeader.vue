<script setup lang="ts">
defineProps<{
  nuevoDisabled: boolean
}>()

const emit = defineEmits<{
  nuevo: []
}>()
</script>

<template>
  <header class="border-b border-neutral-200 bg-white">
    <div
      class="mx-auto flex max-w-5xl items-center justify-between px-4 py-5"
    >
      <div>
        <h1 class="text-lg font-semibold tracking-tight text-neutral-900">
          Estudiantes
        </h1>
        <p class="mt-0.5 text-sm text-neutral-500">
          Prueba tecnica Universidad regional
        </p>
      </div>
      <button
        type="button"
        class="rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-neutral-800 shadow-sm transition hover:bg-neutral-50 disabled:opacity-50"
        :disabled="nuevoDisabled"
        @click="emit('nuevo')"
      >
        Nuevo estudiante
      </button>
    </div>
  </header>
</template>
