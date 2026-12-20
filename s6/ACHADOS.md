
# Avaliação Heurística — Painel de Clientes

## 1. Identificação

- Avaliador: Fernando José
- Data: 16/12/2026
- Disciplina: Programação Web
- Instituição: Universidade Estadual da Paraíba
- Sistema avaliado: Painel de Clientes
- Método: Avaliação Heurística de Nielsen e Lighthouse

## 2. Objetivo

Identificar problemas de usabilidade e acessibilidade
no painel de clientes disponibilizado pelo professor,
aplicando as heurísticas de Nielsen, testes funcionais,
navegação por teclado e avaliações automatizadas
com a ferramenta Lighthouse.

## 3. Escala de gravidade

- 0: Não representa um problema de usabilidade.
- 1: Problema cosmético.
- 2: Problema pequeno de usabilidade.
- 3: Problema grave de usabilidade.
- 4: Problema crítico de usabilidade.

## 4. Problemas identificados

| Nº | Onde | O que observei | Heurística | Gravidade | Correção |
|---|---|---|---|---|---|
| 1 | Cabeçalho | Título com termos técnicos pouco compreensíveis | H2 | 2 | Conserto 1 |
| 2 | Cabeçalho | Informações técnicas desnecessárias | H8 | 2 | Conserto 3 |
| 3 | Formulário | Campos identificados como nm_cliente, nr_doc e ds_email | H2 | 3 | Conserto 3 |
| 4 | Formulário | Ausência de rótulos permanentes | H6 | 3 | Conserto 3 |
| 5 | Formulário | Botão de cadastro identificado como POST | H2 | 3 | Conserto 3 |
| 6 | Formulário | Ausência de instruções sobre o formato do CPF | H10 | 2 | Conserto 3 |
| 7 | Interface | Textos com baixo contraste visual | Acessibilidade | 3 | Conserto 2 |
| 8 | Tabela | Colunas identificadas por abreviações técnicas | H2 | 2 | Conserto 3 |
| 9 | Tabela | Ações de edição e exclusão pouco intuitivas | H6 | 3 | Conserto 3 |
| 10 | Logotipo | Imagem sem texto alternativo | Acessibilidade | 3 | Conserto 1 |
| 11 | Página | Ausência de título no documento HTML | Acessibilidade | 2 | Conserto 1 |
| 12 | Página | Restrição de ampliação da interface | Acessibilidade | 3 | Conserto 1 |
| 13 | Formulário | Ausência de feedback durante o salvamento | H1 | 3 | Conserto 3 |
| 14 | Exclusão | Ausência de confirmação antes de remover um cliente | H5 | 4 | Conserto 3 |
| 15 | Edição | Ausência de opção para cancelar uma edição | H3 | 3 | Conserto 3 |
| 16 | Formulário | Mensagens de erro pouco compreensíveis | H9 | 3 | Conserto 3 |
| 17 | Formulário | Ausência de validação prévia dos campos | H5 | 3 | Conserto 3 |
| 18 | Interface | Foco pouco visível durante a navegação por teclado | Acessibilidade | 3 | Conserto 2 |
| 19 | Formulário | Ação de cadastro inadequada para navegação por teclado | H7 | 3 | Conserto 3 |
| 20 | Tabela | Ausência de gerenciamento do foco após exclusão | H3 / SPA | 3 | Conserto 3 |

## 5. Correções realizadas

### Conserto 1 — Estrutura semântica do HTML

Foram realizadas as seguintes alterações:

- Definição do idioma português brasileiro.
- Inclusão de título no documento.
- Inclusão do atributo alt na imagem.
- Remoção da restrição de ampliação.
- Utilização dos elementos header e main.
- Organização da hierarquia dos títulos.
- Substituição do título técnico por linguagem compreensível.

Resultado do Lighthouse: 93/100.

### Conserto 2 — Contraste e foco visível

Foram realizadas as seguintes alterações:

- Substituição das cores com baixo contraste.
- Utilização de fundo azul-escuro no cabeçalho.
- Melhoria da legibilidade dos textos.
- Padronização dos tamanhos dos títulos.
- Inclusão de contorno de foco visível.
- Melhoria do espaçamento dos elementos.

Resultado do Lighthouse: 100/100.

### Conserto 3 — Formulário e JavaScript

Foram realizadas as seguintes alterações:

- Inclusão de rótulos nos campos do formulário.
- Utilização de botões HTML semânticos.
- Validação dos campos obrigatórios.
- Validação do formato do CPF e do e-mail.
- Inclusão de instruções para preenchimento.
- Inclusão de confirmação de exclusão.
- Inclusão da opção de cancelar edição.
- Melhoria das mensagens de sucesso e erro.
- Feedback durante operações assíncronas.
- Inclusão de região aria-live.
- Gerenciamento do foco após as operações.
- Bloqueio dos botões durante operações.
- Formatação do CPF na tabela.
- Remoção das informações técnicas desnecessárias.

Resultado do Lighthouse: 100/100.

## 6. Resultados do Lighthouse

| Etapa | Acessibilidade |
|---|---|
| Painel original | 47/100 |
| Conserto 1 — HTML | 93/100 |
| Conserto 2 — CSS | 100/100 |
| Conserto 3 — Formulário e JavaScript | 100/100 |

A melhoria total foi de 53 pontos na avaliação
automatizada de acessibilidade.


## 7. Navegação por teclado

### Antes das correções

O painel original apresentava limitações relacionadas
à navegação por teclado, incluindo ausência de foco
claramente visível e utilização de elementos não
semânticos para executar ações.

### Depois das correções

Os campos e botões passaram a utilizar elementos
HTML adequados, permitindo navegação com Tab,
Shift + Tab e ativação das ações pelo teclado.

O foco passou a apresentar indicação visual e
gerenciamento após as operações de cadastro,
edição e exclusão.

## 8. Testes funcionais

| Teste | Resultado |
|---|---|
| Cadastro de cliente | Realizado |
| Cadastro com CPF duplicado | Realizado |
| Validação de campos vazios | Realizado |
| Validação de e-mail inválido | Realizado |
| Edição de cliente | Realizado |
| Cancelamento de edição | Realizado |
| Cancelamento de exclusão | Realizado |
| Confirmação de exclusão | Realizado |
| Navegação por teclado | Realizado |
| Feedback de carregamento | Realizado |
| Gerenciamento de foco | Realizado |

## 9. Conclusão

A avaliação heurística permitiu identificar problemas
relacionados à usabilidade, acessibilidade, prevenção
de erros, consistência e interação com o usuário.

Inicialmente, o painel apresentou uma pontuação
de 47/100 no Lighthouse. Após a aplicação das três
etapas de correção, a pontuação atingiu 100/100.

Além da melhoria na avaliação automatizada, foram
implementados recursos que facilitam a interação,
como validação de formulários, mensagens de feedback,
confirmação de exclusão e navegação por teclado.

A pontuação máxima no Lighthouse não garante
acessibilidade completa, sendo necessário complementar
a avaliação com testes manuais.

As alterações demonstram a importância das heurísticas
de Nielsen e das boas práticas de acessibilidade
no desenvolvimento de interfaces web.
