<script setup>
import { ref } from 'vue'

const props = defineProps({
  titulo: { type: String, required: true },
  descricao: { type: String, required: true },
})

const emit = defineEmits(['interesse'])
const interessado = ref(false)

function marcarInteresse() {
  if (interessado.value) return
  interessado.value = true
  emit('interesse', props.titulo)
}
</script>

<template>
  <article class="project-card">
    <p class="label">Frente do projeto</p>
    <h2>{{ titulo }}</h2>
    <p>{{ descricao }}</p>
    <button
      type="button"
      :aria-pressed="interessado"
      :disabled="interessado"
      @click="marcarInteresse"
    >
      {{ interessado ? 'Interesse registrado' : 'Marcar interesse' }}
    </button>
  </article>
</template>

<style scoped>
.project-card {
  height: 100%;
  padding: 24px;
  background: #f2f7fc;
  border: 1px solid #d7e4f1;
  border-left: 8px solid #145da0;
  border-radius: 8px;
}

.project-card h2 {
  margin: 0;
  color: #123d63;
}

.project-card > p:not(.label) {
  margin: 12px 0 20px;
  color: #40566b;
  line-height: 1.6;
}

.label {
  margin: 0 0 8px;
  color: #145da0;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

button {
  min-height: 44px;
  padding: 12px 18px;
  color: #ffffff;
  font-weight: 700;
  background: #145da0;
  border: 0;
  border-radius: 6px;
}

button:hover:not(:disabled) {
  background: #0e477b;
}

button:disabled {
  cursor: default;
  opacity: 0.72;
}

button:focus-visible {
  outline: 3px solid #f0b429;
  outline-offset: 3px;
}
</style>
