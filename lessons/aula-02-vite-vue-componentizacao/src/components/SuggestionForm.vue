<script setup>
import { ref } from 'vue'

const emit = defineEmits(['sugestao'])

const titulo = ref('')
const descricao = ref('')
const erroTitulo = ref('')
const erroDescricao = ref('')
const sucesso = ref('')

function validarTitulo(valor) {
  const texto = valor.trim()
  if (!texto) return 'Informe o título da sugestão.'
  if (texto.length < 5) return 'O título precisa ter pelo menos 5 caracteres.'
  if (texto.length > 60) return 'O título deve ter no máximo 60 caracteres.'
  return ''
}

function validarDescricao(valor) {
  const texto = valor.trim()
  if (!texto) return 'Informe a descrição da sugestão.'
  if (texto.length < 15) return 'A descrição precisa ter pelo menos 15 caracteres.'
  if (texto.length > 300) return 'A descrição deve ter no máximo 300 caracteres.'
  return ''
}

function editarTitulo() {
  erroTitulo.value = ''
  sucesso.value = ''
}

function editarDescricao() {
  erroDescricao.value = ''
  sucesso.value = ''
}

function registrar() {
  const tituloLimpo = titulo.value.trim()
  const descricaoLimpa = descricao.value.trim()

  erroTitulo.value = validarTitulo(titulo.value)
  erroDescricao.value = validarDescricao(descricao.value)

  if (erroTitulo.value || erroDescricao.value) {
    sucesso.value = ''
    return
  }

  emit('sugestao', {
    titulo: tituloLimpo,
    descricao: descricaoLimpa,
  })

  titulo.value = ''
  descricao.value = ''
  erroTitulo.value = ''
  erroDescricao.value = ''
  sucesso.value = 'Sugestão registrada nesta sessão.'
}

function limpar() {
  titulo.value = ''
  descricao.value = ''
  erroTitulo.value = ''
  erroDescricao.value = ''
  sucesso.value = ''
}
</script>

<template>
  <form class="suggestion-form" data-testid="suggestion-form" novalidate @submit.prevent="registrar">
    <div class="field">
      <label for="suggestion-title">Título da sugestão</label>
      <input
        id="suggestion-title"
        v-model="titulo"
        data-testid="title-input"
        type="text"
        autocomplete="off"
        :aria-invalid="Boolean(erroTitulo)"
        :aria-describedby="erroTitulo ? 'title-error' : undefined"
        @input="editarTitulo"
      >
      <p v-if="erroTitulo" id="title-error" data-testid="title-error" class="field-error" role="alert">
        {{ erroTitulo }}
      </p>
    </div>

    <div class="field">
      <label for="suggestion-description">Descrição da sugestão</label>
      <textarea
        id="suggestion-description"
        v-model="descricao"
        data-testid="description-input"
        rows="4"
        :aria-invalid="Boolean(erroDescricao)"
        :aria-describedby="erroDescricao ? 'description-error' : undefined"
        @input="editarDescricao"
      ></textarea>
      <p v-if="erroDescricao" id="description-error" data-testid="description-error" class="field-error" role="alert">
        {{ erroDescricao }}
      </p>
    </div>

    <div class="actions">
      <button data-testid="submit-suggestion" type="submit">Registrar sugestão</button>
      <button data-testid="clear-suggestion" class="secondary" type="button" @click="limpar">Limpar</button>
    </div>

    <p v-if="sucesso" data-testid="suggestion-success" class="success" role="status" aria-live="polite">
      {{ sucesso }}
    </p>
  </form>
</template>

<style scoped>
.suggestion-form {
  display: grid;
  gap: 16px;
  padding: 20px;
  border: 1px solid #d7e4f1;
  border-radius: 10px;
  background: #ffffff;
}

.field {
  display: grid;
  gap: 7px;
}

label {
  color: #174b78;
  font-weight: 700;
}

input,
textarea {
  width: 100%;
  min-height: 46px;
  padding: 11px 12px;
  color: #172b3a;
  font: inherit;
  border: 1px solid #9bb6d0;
  border-radius: 7px;
  background: #ffffff;
}

textarea {
  min-height: 112px;
  resize: vertical;
}

input:focus-visible,
textarea:focus-visible,
button:focus-visible {
  outline: 3px solid #f0b429;
  outline-offset: 2px;
}

[aria-invalid="true"] {
  border-color: #a32020;
}

.field-error {
  margin: 0;
  color: #a32020;
  font-size: 0.9rem;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

button {
  min-height: 44px;
  padding: 11px 17px;
  color: #ffffff;
  font: inherit;
  font-weight: 700;
  border: 0;
  border-radius: 7px;
  background: #145da0;
}

button:hover {
  background: #0e477b;
}

button.secondary {
  color: #145da0;
  border: 1px solid #145da0;
  background: #ffffff;
}

button.secondary:hover {
  background: #edf5fc;
}

.success {
  margin: 0;
  color: #17633a;
  font-weight: 700;
}
</style>
