# Aula 04 — preparação para verificação e explicação individual

Este roteiro não substitui a execução oficial do checker nem a explicação oral da estudante.

## Preparar o pacote oficial

O pacote da Missão 04 está no repositório do professor. O projeto deste repositório ainda precisa receber o diretório `course/` pelo instalador oficial disponibilizado no portal. Não copie arquivos isolados nem altere o manifesto/hash.

Siga as instruções do professor em `docs/PREPARAR_VERIFICADOR.md`. A preparação de Playwright fica fora do projeto e deve ser feita no ambiente autorizado do laboratório. Não instale ferramentas globais nem altere `package.json`/lockfile sem autorização.

Depois que o pacote oficial estiver instalado e a estação preparada:

1. Terminal 1, na pasta `lessons/aula-02-vite-vue-componentizacao`: `npm ci`.
2. No mesmo projeto, iniciar `npm run dev` e manter o servidor ativo.
3. Terminal 2, na mesma pasta: `node course/runner.mjs status`.
4. Executar `node course/runner.mjs mission 04` para revisar o enunciado.
5. Executar `node course/runner.mjs check 04`.
6. Arquivar `docs/entregas/missao-04/checker-04.json` e anotar PASS/FAIL/NOT_VERIFIED por teste.
7. Não editar o checker para produzir aprovação. Se Playwright/navegador não estiver preparado, registrar NOT_VERIFIED e pedir apoio ao professor.

## O que o checker verifica

T01–T16 cobrem vazio, espaços, limites de tamanho, normalização, erros por campo, correção, Enter, quebra de linha, limpeza, duplicação, múltiplos registros, independência dos cartões da Aula 03, teclado/acessibilidade, recarga e build.

A versão oficial da missão especifica título entre 5 e 60 caracteres e descrição entre 15 e 300, após trim. O relatório do checker não é nota oficial.

## Roteiro para a explicação individual

Use suas próprias palavras. Não leia como se fosse uma declaração pronta; demonstre no código.

1. **Componente:** localize `src/components/SuggestionForm.vue` e explique por que o formulário fica separado do App.
2. **Estado:** mostre `v-model` ou os bindings usados e explique como os campos refletem o estado.
3. **Validação:** explique `trim()`, mínimo/máximo do título (5–60) e da descrição (15–300).
4. **Emissão:** mostre o evento `sugestao` e o objeto enviado somente quando ambos os campos são válidos.
5. **Resumo:** mostre como o App recebe o evento e atualiza contador e última sugestão.
6. **Acessibilidade:** demonstre rótulos, mensagens por campo, teclado e foco.
7. **Pequena alteração ao vivo:** com autorização, altere uma regra de validação, explique o impacto e restaure o valor correto.

### Perguntas de compreensão
- Por que normalizar antes de validar?
- Por que Enter no input envia, mas Enter no textarea deve inserir uma quebra?
- Por que limpar o formulário não deve zerar o resumo já registrado?
- Como impedir dois registros por uma única submissão?
- Como diferenciar o total de sugestões do total de interesses?

**Status da explicação:** pendente de apresentação individual pela estudante.
