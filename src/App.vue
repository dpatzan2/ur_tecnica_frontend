<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import * as carrerasApi from './api/carreras'
import * as estudiantesApi from './api/estudiantes'
import type {
  Carrera,
  Estudiante,
  EstudianteFormFields,
  EstudiantePayload,
} from './api/types'
import AppHeader from './components/AppHeader.vue'
import ErrorAlert from './components/ErrorAlert.vue'
import EstudianteFormModal from './components/EstudianteFormModal.vue'
import EstudiantesTable from './components/EstudiantesTable.vue'
import LoadingPanel from './components/LoadingPanel.vue'
import SinCarrerasMessage from './components/SinCarrerasMessage.vue'
import { errMessage } from './utils/apiError'
import { formatFecha } from './utils/format'

const estudiantes = ref<Estudiante[]>([])
const carreras = ref<Carrera[]>([])
const loading = ref(true)
const error = ref<string | null>(null)
const modalOpen = ref(false)
const editingId = ref<number | null>(null)
const saving = ref(false)

const form = ref<EstudianteFormFields>({
  nombre: '',
  apellido: '',
  email: '',
  fecha_nacimiento: '',
  carrera_id: '',
})

const tituloModal = computed(() =>
  editingId.value === null ? 'Nuevo estudiante' : 'Editar estudiante',
)

function payloadDesdeForm(): EstudiantePayload | null {
  const cid = Number(form.value.carrera_id)
  if (Number.isNaN(cid)) return null
  return {
    nombre: form.value.nombre.trim(),
    apellido: form.value.apellido.trim(),
    email: form.value.email.trim(),
    fecha_nacimiento: form.value.fecha_nacimiento.trim() || null,
    carrera_id: cid,
  }
}

async function cargar() {
  error.value = null
  loading.value = true
  try {
    const [e, c] = await Promise.all([
      estudiantesApi.fetchEstudiantes(),
      carrerasApi.fetchCarreras(),
    ])
    estudiantes.value = e
    carreras.value = c
  } catch (e) {
    error.value = errMessage(e)
  } finally {
    loading.value = false
  }
}

function abrirNuevo() {
  editingId.value = null
  form.value = {
    nombre: '',
    apellido: '',
    email: '',
    fecha_nacimiento: '',
    carrera_id: carreras.value[0]?.id ?? '',
  }
  modalOpen.value = true
}

function abrirEditar(row: Estudiante) {
  editingId.value = row.id
  form.value = {
    nombre: row.nombre,
    apellido: row.apellido,
    email: row.email,
    fecha_nacimiento: row.fecha_nacimiento
      ? formatFecha(row.fecha_nacimiento)
      : '',
    carrera_id: row.carrera_id,
  }
  modalOpen.value = true
}

function cerrarModal() {
  modalOpen.value = false
}

async function guardar() {
  const payload = payloadDesdeForm()
  if (!payload) {
    error.value = 'Seleccioná una carrera.'
    return
  }
  saving.value = true
  error.value = null
  try {
    if (editingId.value === null) {
      await estudiantesApi.createEstudiante(payload)
    } else {
      await estudiantesApi.updateEstudiante(editingId.value, payload)
    }
    cerrarModal()
    await cargar()
  } catch (e) {
    error.value = errMessage(e)
  } finally {
    saving.value = false
  }
}

async function eliminar(row: Estudiante) {
  if (!confirm(`¿Eliminar a ${row.nombre} ${row.apellido}?`)) return
  error.value = null
  try {
    await estudiantesApi.deleteEstudiante(row.id)
    await cargar()
  } catch (e) {
    error.value = errMessage(e)
  }
}

onMounted(() => {
  cargar()
})
</script>

<template>
  <div class="min-h-svh bg-neutral-50 text-neutral-900">
    <AppHeader
      :nuevo-disabled="loading || carreras.length === 0"
      @nuevo="abrirNuevo"
    />

    <main class="mx-auto max-w-5xl px-4 py-8">
      <ErrorAlert v-if="error" :message="error" />

      <LoadingPanel v-if="loading" />

      <SinCarrerasMessage v-else-if="carreras.length === 0" />

      <EstudiantesTable
        v-else
        :estudiantes="estudiantes"
        @edit="abrirEditar"
        @remove="eliminar"
      />
    </main>

    <EstudianteFormModal
      v-model:form="form"
      :open="modalOpen"
      :titulo="tituloModal"
      :carreras="carreras"
      :saving="saving"
      @close="cerrarModal"
      @submit="guardar"
    />
  </div>
</template>
