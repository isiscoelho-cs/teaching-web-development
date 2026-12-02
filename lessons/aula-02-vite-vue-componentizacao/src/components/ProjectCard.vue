<template>
  <article class="project-card">
    <p class="label">Proposta do projeto</p>
    <h2>Avaliações com critérios claros</h2>
    <p>
      O Universo IF Avalia pretende reunir atividades, critérios e devolutivas
      em um só ambiente, ajudando estudantes a entender o que será avaliado
      e professores a organizar o acompanhamento.
    </p>
    <ul>
      <li>Atividades e orientações organizadas;</li>
      <li>Critérios de avaliação visíveis;</li>
      <li>Feedback para apoiar a aprendizagem.</li>
    </ul>
    <p class="disclaimer">
      Protótipo acadêmico: esta tela ainda não autentica usuários nem salva notas.
    </p>
  </article>
</template>

<style scoped>
.project-card {
  padding: 24px;
  background: #f2f7fc;
  border-left: 8px solid #145da0;
  border-radius: 8px;
}

.project-card h2 {
  margin: 0;
  color: #123d63;
}

.project-card > p:not(.label) {
  margin: 12px 0 16px;
  line-height: 1.6;
}

.project-card ul {
  padding-left: 22px;
  line-height: 1.8;
}

.label {
  margin: 0 0 8px;
  color: #145da0;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.disclaimer {
  padding-top: 12px;
  color: #5f6b65;
  font-size: 0.85rem;
  border-top: 1px solid #d9e2dc;
}
</style>
