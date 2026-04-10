<script setup lang="ts">
import type { Estudiante } from '../api/types'
import { formatFecha } from '../utils/format'

defineProps<{
  estudiantes: Estudiante[]
}>()

const emit = defineEmits<{
  edit: [row: Estudiante]
  remove: [row: Estudiante]
}>()
</script>

<template>
  <div
    class="overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm"
  >
    <div class="overflow-x-auto">
      <table class="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr class="border-b border-neutral-200 bg-neutral-50/80">
            <th class="px-4 py-3 font-medium text-neutral-600">Nombre</th>
            <th class="px-4 py-3 font-medium text-neutral-600">Apellido</th>
            <th class="px-4 py-3 font-medium text-neutral-600">Email</th>
            <th class="px-4 py-3 font-medium text-neutral-600">Fecha nac.</th>
            <th class="px-4 py-3 font-medium text-neutral-600">Carrera</th>
            <th
              class="w-px whitespace-nowrap px-4 py-3 text-right font-medium text-neutral-600"
            >
              Acciones
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="estudiantes.length === 0">
            <td colspan="6" class="px-4 py-10 text-center text-neutral-500">
              No hay estudiantes todavía.
            </td>
          </tr>
          <tr
            v-for="row in estudiantes"
            :key="row.id"
            class="border-b border-neutral-100 last:border-0"
          >
            <td class="px-4 py-3 text-neutral-900">{{ row.nombre }}</td>
            <td class="px-4 py-3 text-neutral-900">{{ row.apellido }}</td>
            <td class="px-4 py-3 text-neutral-700">{{ row.email }}</td>
            <td class="px-4 py-3 text-neutral-600 tabular-nums">
              {{ formatFecha(row.fecha_nacimiento) }}
            </td>
            <td class="px-4 py-3 text-neutral-800">
              {{ row.carrera?.nombre ?? '—' }}
            </td>
            <td class="px-4 py-3 text-right">
              <button
                type="button"
                class="mr-2 rounded border border-neutral-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
                @click="emit('edit', row)"
              >
                Editar
              </button>
              <button
                type="button"
                class="rounded border border-red-200 bg-white px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
                @click="emit('remove', row)"
              >
                Eliminar
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
