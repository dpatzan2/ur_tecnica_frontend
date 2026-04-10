<script setup lang="ts">
import type { Carrera, EstudianteFormFields } from '../api/types'

defineProps<{
  open: boolean
  titulo: string
  carreras: Carrera[]
  saving: boolean
}>()

const emit = defineEmits<{
  close: []
  submit: []
}>()

const form = defineModel<EstudianteFormFields>('form', { required: true })
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-estudiante-title"
      @click.self="emit('close')"
    >
      <div
        class="w-full max-w-md rounded-lg border border-neutral-200 bg-white p-6 shadow-lg"
        @click.stop
      >
        <h2
          id="modal-estudiante-title"
          class="text-base font-semibold text-neutral-900"
        >
          {{ titulo }}
        </h2>
        <form class="mt-5 space-y-4" @submit.prevent="emit('submit')">
          <div>
            <label
              class="block text-xs font-medium text-neutral-600"
              for="f-nombre"
            >Nombre</label>
            <input
              id="f-nombre"
              v-model="form.nombre"
              required
              class="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm outline-none ring-neutral-400 focus:border-neutral-400 focus:ring-2 focus:ring-neutral-200"
            >
          </div>
          <div>
            <label
              class="block text-xs font-medium text-neutral-600"
              for="f-apellido"
            >Apellido</label>
            <input
              id="f-apellido"
              v-model="form.apellido"
              required
              class="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
            >
          </div>
          <div>
            <label
              class="block text-xs font-medium text-neutral-600"
              for="f-email"
            >Email</label>
            <input
              id="f-email"
              v-model="form.email"
              type="email"
              required
              class="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
            >
          </div>
          <div>
            <label
              class="block text-xs font-medium text-neutral-600"
              for="f-fecha"
            >Fecha de nacimiento</label>
            <input
              id="f-fecha"
              v-model="form.fecha_nacimiento"
              type="date"
              class="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
            >
          </div>
          <div>
            <label
              class="block text-xs font-medium text-neutral-600"
              for="f-carrera"
            >Carrera</label>
            <select
              id="f-carrera"
              v-model="form.carrera_id"
              required
              class="mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
            >
              <option disabled value="">
                Elegir carrera
              </option>
              <option
                v-for="c in carreras"
                :key="c.id"
                :value="c.id"
              >
                {{ c.nombre }}
              </option>
            </select>
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button
              type="button"
              class="rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
              @click="emit('close')"
            >
              Cancelar
            </button>
            <button
              type="submit"
              class="rounded-md bg-neutral-900 px-3 py-2 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-50"
              :disabled="saving"
            >
              {{ saving ? 'Guardando…' : 'Guardar' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>
