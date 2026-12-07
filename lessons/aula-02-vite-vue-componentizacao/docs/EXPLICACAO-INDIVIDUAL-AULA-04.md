# Aula 04 — preparação para verificação e explicação individual

Este roteiro não substitui a execução oficial do checker nem a avaliação do professor.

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

## Roteiro de referência para a explicação

A estudante informou que já realizou a apresentação. Este roteiro fica disponível como referência; não é uma solicitação para repetir a apresentação.

1. **Componente:** `src/components/SuggestionForm.vue` separa a responsabilidade do formulário do App.
2. **Estado:** `ref` e `v-model` mantêm os campos sincronizados com a interface.
3. **Validação:** `trim()`, mínimo/máximo do título (5–60) e da descrição (15–300).
4. **Emissão:** o evento `sugestao` envia `{ titulo, descricao }` somente quando ambos os campos são válidos.
5. **Resumo:** o App recebe o evento e atualiza o contador e a última sugestão.
6. **Acessibilidade:** rótulos associados, mensagens por campo, operação por teclado e foco visível.
7. **Pequena alteração de regra:** a demonstração individual já foi informada como realizada; qualquer nova alteração só será necessária se o professor solicitar.

### Perguntas de compreensão

- **Por que normalizar antes de validar?** Para desconsiderar espaços nas extremidades ao contar caracteres e emitir os dados limpos, sem remover espaços internos.
- **Por que Enter no input envia, mas Enter no textarea deve inserir uma quebra?** Porque o input é um campo de linha única dentro do formulário; o textarea precisa permitir texto multilinha.
- **Por que limpar o formulário não deve zerar o resumo?** Porque os campos temporários do formulário e os registros válidos mantidos pelo App são estados diferentes.
- **Como impedir dois registros por uma única submissão?** Usar o evento submit do formulário com `@submit.prevent`, sem duplicar a chamada no clique do botão.
- **Como diferenciar o total de sugestões do total de interesses?** Manter estados/contadores separados no App.

## Status da apresentação

**Apresentação individual: realizada, conforme informado pela estudante.**

## Pendência técnica verificável

A execução oficial do checker T01–T16 ainda precisa de evidência JSON gerada no ambiente autorizado. A ausência desse arquivo não deve ser tratada como falha dos testes; significa que eles não estão confirmados.
