<script setup>
import { computed, ref } from 'vue'
import AppHeader from './components/AppHeader.vue'
import ProjectCard from './components/ProjectCard.vue'
import SuggestionForm from './components/SuggestionForm.vue'
import AppFooter from './components/AppFooter.vue'

const projetos = [
  {
    id: 'avaliacoes',
    titulo: 'Organização de avaliações',
    descricao: 'Atividades e orientações reunidas para que estudantes saibam o que precisam realizar e acompanhar.',
  },
  {
    id: 'criterios',
    titulo: 'Critérios transparentes',
    descricao: 'Critérios e devolutivas apresentados com clareza para apoiar o acompanhamento da aprendizagem.',
  },
]

const totalInteresses = ref(0)
const sugestoes = ref([])
const ultimaSugestao = computed(() => sugestoes.value.at(-1) ?? null)

function registrarInteresse() {
  totalInteresses.value += 1
}

function registrarSugestao(sugestao) {
  sugestoes.value.push(sugestao)
}
</script>

<template>
  <div class="page-shell">
    <AppHeader />

    <main>
      <section class="interests" aria-labelledby="interests-title">
        <div class="section-heading">
          <h2 id="interests-title">Conheça as propostas</h2>
          <p>Marque seu interesse em cada frente. Cada cartão registra uma única escolha nesta sessão.</p>
        </div>

        <div class="project-grid">
          <ProjectCard
            v-for="projeto in projetos"
            :key="projeto.id"
            :titulo="projeto.titulo"
            :descricao="projeto.descricao"
            @interesse="registrarInteresse"
          />
        </div>

        <p class="interest-summary" aria-live="polite">
          Interesses registrados nesta sessão:
          <strong data-testid="interest-total">{{ totalInteresses }}</strong>
        </p>
      </section>

      <section class="suggestions" aria-labelledby="suggestions-title">
        <div class="section-heading">
          <h2 id="suggestions-title">Sugira uma melhoria</h2>
          <p>Compartilhe uma ideia para tornar o Universo IF Avalia mais útil.</p>
        </div>

        <SuggestionForm @sugestao="registrarSugestao" />

        <section class="suggestion-summary" aria-labelledby="summary-title" aria-live="polite">
          <h3 id="summary-title">Resumo desta sessão</h3>
          <p>Total de sugestões válidas:
            <strong data-testid="suggestion-total">{{ sugestoes.length }}</strong>
          </p>
          <template v-if="ultimaSugestao">
            <p class="summary-label">Último título</p>
            <p data-testid="suggestion-last-title">{{ ultimaSugestao.titulo }}</p>
            <p class="summary-label">Última descrição</p>
            <p data-testid="suggestion-last-description">{{ ultimaSugestao.descricao }}</p>
          </template>
          <p v-else class="empty-summary">Nenhuma sugestão registrada nesta sessão.</p>
        </section>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<style scoped>
.interests,
.suggestions {
  margin-top: 28px;
}

.section-heading {
  margin-bottom: 16px;
}

.section-heading h2,
.suggestion-summary h3 {
  margin: 0;
  color: #123d63;
}

.section-heading p {
  margin: 8px 0 0;
  color: #40566b;
  line-height: 1.6;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 16px;
}

.interest-summary {
  margin: 14px 0 0;
  color: #40566b;
}

.interest-summary strong {
  color: #145da0;
  font-variant-numeric: tabular-nums;
}

.suggestion-summary {
  margin-top: 20px;
  padding: 18px;
  border: 1px solid #d7e4f1;
  border-radius: 10px;
  background: #f7fafd;
  overflow-wrap: anywhere;
}

.suggestion-summary h3 {
  margin-bottom: 12px;
}

.suggestion-summary p {
  margin: 8px 0 0;
  color: #40566b;
  line-height: 1.5;
}

.suggestion-summary .summary-label {
  margin-top: 14px;
  color: #174b78;
  font-size: 0.85rem;
  font-weight: 700;
}

.empty-summary {
  color: #64748b !important;
  font-style: italic;
}
</style>
