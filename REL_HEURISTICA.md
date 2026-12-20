
# Relatório de Avaliação Heurística — Moral Cell

## 1. Identificação

- **Aluno:** Fernando José
- **Instituição:** Universidade Estadual da Paraíba (UEPB)
- **Curso:** Ciência da Computação
- **Disciplina:** Programação Web
- **Sistema:** Moral Cell
- **Atividade:** Semana 6 — Avaliação Heurística
- **Data:** 16/12/2026

## 2. Introdução

O sistema Moral Cell é uma aplicação web destinada ao
gerenciamento de uma assistência técnica de celulares,
permitindo o cadastro e gerenciamento de clientes,
aparelhos, técnicos e ordens de serviço.

A avaliação heurística tem como finalidade identificar
problemas de usabilidade e acessibilidade presentes na
interface, considerando as heurísticas de Nielsen e
as boas práticas de desenvolvimento web.

## 3. Objetivos

- Avaliar a usabilidade da interface.
- Identificar problemas de acessibilidade.
- Analisar o comportamento da aplicação SPA.
- Identificar oportunidades de melhoria.
- Implementar duas correções no frontend.
- Comparar os resultados antes e depois das alterações.

## 4. Metodologia

A avaliação considerou os seguintes métodos:

- Inspeção das interfaces do sistema.
- Aplicação das dez heurísticas de Nielsen.
- Avaliação automatizada utilizando o Lighthouse.
- Navegação utilizando o teclado.
- Testes de cadastro e exclusão de registros.
- Análise do gerenciamento de foco.
- Inspeção das mensagens de feedback.
- Análise do comportamento da aplicação SPA.

A avaliação automatizada foi realizada utilizando
o Google Chrome, na categoria Accessibility,
em ambiente local.

### 4.1 Escala de gravidade

| Gravidade | Classificação |
|---|---|
| 0 | Não representa um problema de usabilidade |
| 1 | Problema cosmético |
| 2 | Problema menor de usabilidade |
| 3 | Problema grave de usabilidade |
| 4 | Catástrofe de usabilidade |

## 5. Avaliação inicial do Lighthouse

A avaliação inicial apresentou uma pontuação de
94/100 na categoria de acessibilidade.

O principal problema identificado automaticamente
foi o contraste insuficiente entre o texto e o
fundo dos botões do menu de navegação.

![Lighthouse antes das correções](docs/s6/lighthouse-antes.png)

## 6. Problemas identificados

### P1 — Contraste insuficiente no menu de navegação

- **Onde:** Menu principal do painel administrativo.

- **O que observei:** Os botões Aparelhos, Técnicos
  e Ordens de Serviço apresentavam contraste
  insuficiente entre o texto azul e o fundo claro.

- **Heurística violada:** H8 — Design estético
  e minimalista.

- **Acessibilidade:** WCAG 1.4.3 — Contraste mínimo.

- **Gravidade:** 3.

- **Correção proposta:** Utilizar uma tonalidade
  de azul mais escura, aumentando o contraste
  e melhorando a legibilidade.

- **Situação:** Corrigido.

#### Evidência

![Problema de contraste](docs/s6/p1.png)

---

### P2 — Perda de foco após exclusão de registros

- **Onde:** Telas de clientes e aparelhos.

- **O que observei:** Após a exclusão de um registro,
  a tabela é reconstruída dinamicamente, removendo
  o botão que anteriormente possuía o foco do teclado.

  A ausência de redirecionamento explícito do foco
  dificulta a continuidade da navegação por teclado.

- **Heurística violada:** H7 — Flexibilidade
  e eficiência de uso.

- **Acessibilidade:** WCAG 2.4.3 — Ordem do foco.

- **Categoria:** Acessibilidade e comportamento SPA.

- **Gravidade:** 3.

- **Correção proposta:** Direcionar o foco para
  o botão Atualizar após a exclusão e atualização
  da tabela.

- **Situação:** Corrigido.

#### Evidência

![Problema de gerenciamento de foco](docs/s6/p2.png)

---

### P3 — CPF e telefone apresentados sem formatação

- **Onde:** Tabela de clientes cadastrados.

- **O que observei:** Os números de CPF e telefone
  são apresentados como sequências de números,
  sem pontos, traços ou parênteses.

  Essa apresentação dificulta a leitura e a
  identificação das informações pelos usuários.

- **Heurística violada:** H4 — Consistência
  e padrões.

- **Gravidade:** 2.

- **Correção proposta:** Aplicar máscaras de
  formatação na apresentação dos dados, utilizando
  os padrões brasileiros de CPF e telefone.

- **Situação:** Melhoria proposta para a próxima etapa.

#### Evidência

![CPF e telefone sem formatação](docs/s6/p3.png)

---

### P4 — Inconsistência nas mensagens de feedback

- **Onde:** Telas de clientes, aparelhos, técnicos
  e ordens de serviço.

- **O que observei:** As telas de clientes e aparelhos
  utilizam mensagens de feedback integradas à
  interface, enquanto as telas de técnicos e ordens
  de serviço utilizam caixas de diálogo nativas
  do navegador em determinadas operações.

  Essa diferença cria padrões distintos de
  interação dentro do mesmo sistema.

- **Heurística violada:** H4 — Consistência
  e padrões.

- **Gravidade:** 2.

- **Correção proposta:** Padronizar as mensagens
  de sucesso e erro, utilizando um componente
  visual compartilhado entre todas as telas.

- **Situação:** Melhoria proposta para a próxima etapa.

#### Evidência

![Inconsistência nas mensagens](docs/s6/p4.png)

---

### P5 — Inconsistência na identificação da empresa

- **Onde:** Documento de impressão da Ordem de Serviço.

- **O que observei:** A interface principal utiliza
  o nome Moral Cell, enquanto o documento de
  impressão apresenta o nome Pombal Cell nos
  campos de assinatura e rodapé.

  A utilização de nomes diferentes pode causar
  dúvidas sobre a identificação da empresa
  responsável pelo serviço.

- **Heurística violada:** H4 — Consistência
  e padrões.

- **Gravidade:** 2.

- **Correção proposta:** Padronizar a identificação
  da empresa como Moral Cell em toda a aplicação,
  incluindo os documentos gerados para impressão.

- **Situação:** Melhoria proposta para a próxima etapa.

#### Evidência

![Inconsistência na impressão da OS](docs/s6/p5.png)

## 7. Resumo dos problemas encontrados

| ID | Problema | Heurística | Gravidade | Situação |
|---|---|---|---|---|
| P1 | Contraste insuficiente | H8 | 3 | Corrigido |
| P2 | Perda de foco na SPA | H7 | 3 | Corrigido |
| P3 | CPF e telefone sem formatação | H4 | 2 | Pendente |
| P4 | Feedback inconsistente | H4 | 2 | Pendente |
| P5 | Identificação inconsistente da empresa | H4 | 2 | Pendente |

## 8. Correções implementadas

### 8.1 Correção 1 — Contraste do menu (P1)

**Arquivo modificado:**

`frontend/css/style.css`

Foram alteradas as cores dos botões do menu de
navegação, utilizando tonalidades mais escuras
para melhorar o contraste entre o texto e o fundo.

Também foram definidos estilos para os estados
ativo e hover dos botões.

Após a implementação, a pontuação de acessibilidade
do Lighthouse aumentou de 94 para 100 pontos.

**Commit:**

`s6: corrige P1 - contraste do menu de navegacao`

#### Resultado após a primeira correção

![Lighthouse após correção do contraste](docs/s6/lighthouse-conserto-1.png)

### 8.2 Correção 2 — Gerenciamento de foco na SPA (P2)

**Arquivo modificado:**

`frontend/js/main.js`

Foi implementado o redirecionamento do foco após
a exclusão de clientes e aparelhos.

Após a remoção do registro e a atualização da
tabela, o foco é direcionado para o botão
Atualizar da respectiva tela.

Essa alteração permite que o usuário continue
navegando utilizando o teclado, mesmo após
a reconstrução dinâmica dos elementos da tabela.

**Commit:**

`s6: corrige P2 - gerenciamento de foco apos exclusao na SPA`

#### Resultado após a segunda correção

![Gerenciamento de foco corrigido](docs/s6/foco-depois.png)

## 9. Testes manuais de acessibilidade

Os testes de navegação por teclado consideraram
as seguintes operações:

- Cadastro de clientes de teste.
- Navegação utilizando Tab.
- Seleção do botão Remover utilizando o teclado.
- Confirmação da exclusão utilizando Enter.
- Verificação do foco após a exclusão.
- Continuidade da navegação utilizando Tab.
- Repetição do procedimento na tela de aparelhos.

A correção de gerenciamento de foco permite
direcionar a navegação para um elemento que
permanece disponível após a atualização da tabela.

## 10. Resultados do Lighthouse

| Etapa | Acessibilidade |
|---|---:|
| Sistema original | 94/100 |
| Após a primeira correção | 100/100 |
| Após a segunda correção | Consultar evidência final |

A primeira correção proporcionou uma melhoria
comprovada de seis pontos na avaliação automatizada.

A segunda correção foi direcionada principalmente
à navegação por teclado e ao comportamento
dinâmico da aplicação SPA.

Esses aspectos precisam ser avaliados manualmente,
pois nem todos os problemas de acessibilidade
são detectados pelo Lighthouse.

### Evidência da avaliação final

![Lighthouse final](docs/s6/lighthouse-depois.png)

## 11. Melhorias prioritárias para a P2

### Prioridade 1 — Padronização das mensagens

Implementar um componente compartilhado para
apresentação de mensagens de sucesso, erro
e carregamento em todas as telas.

O componente deverá utilizar recursos de
acessibilidade, como regiões aria-live, para
comunicar atualizações aos leitores de tela.

### Prioridade 2 — Formatação dos dados

Implementar máscaras para apresentação de CPF
e telefone, melhorando a legibilidade e a
consistência das informações.

### Prioridade 3 — Padronização da identidade visual

Corrigir as referências ao nome Pombal Cell,
garantindo que todas as interfaces e documentos
utilizem a identificação Moral Cell.

## 12. Conclusão

A avaliação heurística do sistema Moral Cell
permitiu identificar problemas relacionados
à usabilidade, acessibilidade, consistência
e comportamento de aplicações SPA.

Foram documentados cinco problemas e
implementadas duas correções no frontend,
priorizando o contraste visual e o
gerenciamento de foco.

A pontuação de acessibilidade passou de
94 para 100 pontos após a correção de contraste,
demonstrando uma melhoria nos critérios
automatizados avaliados pelo Lighthouse.

A avaliação também demonstrou que uma pontuação
máxima no Lighthouse não garante acessibilidade
completa, sendo necessário complementar a
análise com testes manuais e inspeções heurísticas.

As melhorias implementadas contribuem para uma
interface mais acessível, organizada e eficiente,
preservando as funcionalidades existentes
do sistema Moral Cell.

## 13. Referências

- NIELSEN, Jakob. 10 Usability Heuristics
  for User Interface Design.
- W3C. Web Content Accessibility Guidelines (WCAG).
- Google. Lighthouse — Accessibility Audits.
- Material didático da Semana 6 — Design,
  Usabilidade e Interface.
