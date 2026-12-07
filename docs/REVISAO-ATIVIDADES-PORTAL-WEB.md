# Revisão das atividades do portal — Desenvolvimento de Sistemas Web

Projeto da estudante: **Universo IF Avalia**  
Repositório: `isiscoelho-cs/teaching-web-development`  
Branch de trabalho: `feat/universo-if-avalia-aulas-01-02`

Este registro separa evidência de código, atividades informadas como apresentadas e verificações que dependem de execução real. Não declara teste manual, envio ao professor ou nota sem evidência.

## Aula 01 — Primeira página Web

### Evidências encontradas no projeto
- [x] Página personalizada com o nome Universo IF Avalia, propósito e público.
- [x] HTML, CSS e JavaScript em arquivos separados.
- [x] Botão selecionado por `#acao` e mensagem por `#status`.
- [x] Clique altera o DOM, atualiza o texto e desativa o botão.
- [x] Backlog com três histórias priorizadas (P1, P2 e P3) e critérios observáveis.
- [x] Escopo fora do protótipo explicitado (sem notas reais, autenticação ou armazenamento).

### O que exige observação no computador
- [ ] Abrir a página por HTTP local e observar no Network as requisições de HTML, CSS e JS.
- [ ] Registrar método, status e Content-Type efetivamente exibidos no navegador.
- [ ] Localizar `#acao` e `#status` no Elements e observar o DOM depois do clique.
- [ ] Confirmar Console sem erros na execução local.
- [ ] Preencher o mapa individual de pré-requisitos e responder qual rota de servidor foi usada.
- [ ] Confirmar o commit da atividade no histórico Git.

O mapa é uma autoavaliação; não será preenchido por outra pessoa.

## Aula 02 — Vite, Vue e componentização

### Evidências encontradas no projeto
- [x] `App.vue` importa e compõe `AppHeader`, `ProjectCard` e `AppFooter`.
- [x] Os três componentes estão em arquivos próprios dentro de `src/components/`.
- [x] Há uma comparação entre a versão monolítica e a componentizada.
- [x] Componentes personalizados para o Universo IF Avalia.
- [x] O cabeçalho foi corrigido para identificar o Universo IF Avalia.
- [x] Registro da estrutura e das responsabilidades dos componentes.

### O que depende da execução local
- [ ] Confirmar a rota realmente usada (npm ou Python).
- [ ] Se a rota foi npm, confirmar reconstrução guiada a partir de `docs/App-monolitico.vue`, HMR e `npm run build`.
- [ ] Se a rota foi Python, registrar a comparação entre fonte e build e a validação posterior em máquina com npm.
- [ ] Confirmar Console sem erros e commit local.

Não é necessário criar outro projeto Vite. O roteiro do professor orienta continuar no projeto existente.

## Aula 03 — Props, estado e eventos

### Evidências encontradas no projeto
- [x] `ProjectCard.vue` recebe `titulo` e `descricao` por props.
- [x] O componente declara e emite o evento `interesse`.
- [x] Cada cartão mantém estado próprio com `ref(false)`.
- [x] O botão impede registrar interesse duas vezes no mesmo cartão.
- [x] `App.vue` escuta o evento e atualiza o contador geral de interesses.
- [x] Os cartões são renderizados com `v-for` e `:key`.

### O que exige teste no navegador
- [ ] Clicar em cada cartão e confirmar que o estado é independente.
- [ ] Confirmar que clicar novamente no mesmo cartão não duplica o contador.
- [ ] Confirmar que o resumo geral acompanha os eventos e que o Console não apresenta erros.

## Aula 04 — Formulários e validação (E3-I1)

### Evidências encontradas no projeto
- [x] `SuggestionForm.vue` existe e está integrado ao `App.vue`.
- [x] Título obrigatório entre 5 e 60 caracteres após `trim()`.
- [x] Descrição obrigatória entre 15 e 300 caracteres após `trim()`.
- [x] Mensagens de erro independentes por campo.
- [x] Entradas inválidas não emitem evento nem atualizam o contador.
- [x] Entradas válidas emitem `sugestao` com `{ titulo, descricao }`.
- [x] O App atualiza total e última sugestão, mantendo o contador de interesses separado.
- [x] O botão de limpar não apaga o resumo do App.
- [x] Rótulos, `aria-invalid`, `aria-describedby`, alertas e foco visível presentes.
- [x] A estudante informou que já realizou a apresentação individual; não é necessário repeti-la.

### O que ainda precisa de evidência técnica
- [ ] Executar o checker oficial T01–T16 no ambiente preparado pelo professor.
- [ ] Arquivar `docs/entregas/missao-04/checker-04.json`, se gerado.
- [ ] Confirmar build na versão de Node/dependências prescrita pelo curso.

O checker oficial não está presente na branch de trabalho neste momento. O guia do professor diz para recebê-lo pelo instalador oficial, não copiar arquivos isolados nem alterar `package.json`, `package-lock.json`, manifesto ou hashes.

## Aula 05 — Laboratório Vivo Web ↔ Mobile

O portal apresenta 14 exercícios e 100 XP formativos. O próprio guia recomenda priorizar 01–08 no encontro de 100 minutos; 09–14 são aprofundamento. XP não equivale a nota institucional.

### Roteiro das 14 missões
1. **Primeiro contato:** executar as duas prévias; comparar estado independente.
2. **Caminho do estado:** localizar `useState`, `onChangeText` e `setTitulo`; responder ao quiz.
3. **Identidade:** alterar `TITULO_APLICACAO` para “Memórias do IFMA” e executar.
4. **Dica de preenchimento:** alterar `DICA_CAMPO` para “Ex.: Biblioteca escolar” e comparar placeholder com regra visível.
5. **Limite mínimo:** alterar `MINIMO_CARACTERES` de 5 para 7; testar 6 e 7 caracteres.
6. **Limite máximo:** alterar `MAXIMO_CARACTERES` de 60 para 30; testar 30 e 31 caracteres.
7. **Texto do botão:** alterar `TEXTO_BOTAO` para “Salvar registro de memória”.
8. **Mensagem de erro:** alterar `PREFIXO_ERRO` para “Título curto: digite no mínimo”.
9. **Mensagem de sucesso:** alterar `MENSAGEM_SUCESSO` para “Registro validado nesta sessão.” e testar entrada válida.
10. **Cor:** alterar `COR_BOTAO` para `#1f4f83` e comparar as duas telas.
11. **Espaços:** registrar “  Memória  coletiva  ”; conferir remoção de espaços externos e preservação dos internos.
12. **Entrada inválida:** testar espaços e “abc”, corrigir o texto e observar erro/contador.
13. **Isolamento:** registrar uma memória na Web e outra na prévia móvel; comparar contadores e últimas memórias.
14. **Ponte Web → Mobile:** responder ao quiz sobre React Native Web e o que falta para testar em aparelho real.

### O que precisa ser feito dentro do Laboratório Vivo
- [ ] Executar cada missão na bancada do portal.
- [ ] Clicar em **Conferir missão** após executar cada alteração.
- [ ] Responder aos quizzes das missões 02 e 14.
- [ ] Registrar observações reais em **Evidências**.
- [ ] Preencher a identificação da equipe com nomes confirmados pelos integrantes.
- [ ] Salvar o progresso JSON para continuar depois.
- [ ] Gerar o PDF A4 de evidências quando a equipe decidir entregar.

Essas ações alteram o progresso local da bancada e dependem de interação real no navegador. Não é possível declarar XP, aprovações ou identificação da equipe sem executar a atividade e confirmar os dados.

## Guias rápidos do portal

- [ ] Consultar o guia origin/upstream e confirmar que os remotes locais estão corretos, sem executar pull/merge às cegas.

## Resumo honesto

| Aula | Código/documentação no GitHub | Verificação manual |
|---|---|---|
| 01 | Implementado e personalizado | Network, Elements, servidor local, mapa e ticket de saída |
| 02 | Componentização e personalização encontradas | HMR/build ou validação equivalente conforme rota |
| 03 | Props, estado e eventos implementados | Cliques e independência dos cartões |
| 04 | Formulário e validações implementados; apresentação informada como realizada | Checker T01–T16 e build oficial |
| 05 | Laboratório e roteiro de 14 missões identificados no portal do professor | Executar missões, quizzes, registrar evidências e salvar progresso |

**Importante:** nenhuma atividade foi marcada como enviada ao professor. Um arquivo no GitHub ou um PDF exportado localmente não comprova entrega no canal oficial.
