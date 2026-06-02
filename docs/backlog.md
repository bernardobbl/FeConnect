# Backlog de Requisitos UX — Fé Connect

Backlog derivado dos clusters de pain points do [Journey Map](./journey-map.md), das personas
([Jhonatas](./personas/Persona_Jhonatas.pdf) e [Nathan](./personas/Nathan_Bruno.pdf)) e dos
[Achados Críticos](./pesquisa/Achados_Criticos_Fe_Connect.pdf).

Formato das histórias: **Como [persona], quero [ação], para que [benefício]**.
Critérios de aceitação em **Gherkin** (Dado / Quando / Então).

---

## Épico 1 — Acessibilidade independente de cor

> Cluster de pain points: estado de aba e de filtro comunicado **apenas pela cor azul**,
> invisível para Nathan Bruno (daltônico). Viola WCAG 1.4.1 (Uso da Cor).

### História 1.1 — Estado ativo da navegação

**Como Nathan Bruno, quero** identificar em qual aba estou sem depender da cor,
**para que** eu saiba onde estou no app mesmo sendo daltônico.

**Critérios de aceitação**
```gherkin
Dado que estou navegando entre as abas da barra inferior
Quando uma aba está selecionada
Então o item ativo exibe um indicador não-cromático (ícone preenchido vs. contorno e rótulo em negrito)
E o estado é perceptível sem depender da diferença de cor
```

### História 1.2 — Estado dos filtros da Bíblia

**Como Nathan Bruno, quero** distinguir qual filtro da Bíblia ("Todos / Antigo / Novo") está ativo sem depender da cor,
**para que** eu tenha certeza do que estou visualizando.

**Critérios de aceitação**
```gherkin
Dado que estou na tela Bíblia com os filtros Todos / Antigo / Novo
Quando seleciono um filtro
Então o filtro ativo é destacado por forma e peso de texto (sublinhado e/ou negrito), além da cor
E um leitor consegue identificar o filtro ativo em escala de cinza
```

---

## Épico 2 — Descoberta de conteúdo sem depender de cultura de redes sociais

> Cluster de pain points: a tela **Explorar é 100% hashtags**, paradigma de redes sociais
> opaco para Jhonatas (baixo letramento digital), gerando abandono imediato.

### História 2.1 — Exploração por categorias visuais

**Como Jhonatas Bernardo, quero** explorar o conteúdo por categorias claras com ícones e títulos,
**para que** eu encontre orações e versículos sem precisar entender hashtags.

**Critérios de aceitação**
```gherkin
Dado que abro a tela Explorar
Quando a tela carrega
Então vejo categorias visuais com ícone e título legível (ex.: "Orações", "Versículos do Dia", "Reflexões")
E ao tocar em uma categoria vejo o conteúdo correspondente sem precisar usar hashtags
```

### História 2.2 — Hashtags como recurso secundário

**Como Jhonatas Bernardo, quero** que as hashtags não sejam o único caminho de navegação,
**para que** eu não fique perdido quando não reconheço esse formato.

**Critérios de aceitação**
```gherkin
Dado que estou na tela Explorar
Quando navego pelo conteúdo
Então a navegação por categorias está disponível como caminho principal
E as hashtags aparecem como funcionalidade complementar, não obrigatória
```

---

## Épico 3 — Criação de publicação guiada

> Cluster de pain points: a tela **Nova Publicação** oferece tipos abstratos (Oração, Versículo,
> Reflexão) sem explicação e sem passo a passo, frustrando quem precisa de orientação clara (Jhonatas).

### História 3.1 — Micro-textos explicativos por tipo

**Como Jhonatas Bernardo, quero** entender o que cada tipo de publicação significa antes de escolher,
**para que** eu saiba qual usar sem medo de errar.

**Critérios de aceitação**
```gherkin
Dado que abro a tela Nova Publicação
Quando vejo os tipos Oração, Versículo e Reflexão
Então cada tipo exibe um micro-texto descritivo (ex.: "Compartilhe um pedido de oração...")
E vejo um exemplo de publicação antes de começar a escrever
```

### História 3.2 — Fluxo de criação em etapas (wizard)

**Como Jhonatas Bernardo, quero** criar uma publicação seguindo passos guiados com progresso visível,
**para que** eu consiga publicar mesmo tendo pouca familiaridade com aplicativos.

**Critérios de aceitação**
```gherkin
Dado que escolhi um tipo de publicação
Quando inicio a criação
Então o app me conduz por etapas curtas (2 a 3 passos) com indicação de progresso
E o botão "Publicar" só fica habilitado quando há conteúdo válido (texto ou imagem)
```

---

## Requisitos Não Funcionais (RNF)

| ID | Categoria | Requisito |
|----|-----------|-----------|
| RNF-01 | **Acessibilidade** | A interface deve estar em conformidade com **WCAG 2.2 nível AA**, garantindo que nenhuma informação de estado dependa exclusivamente da cor (critério 1.4.1) e que o contraste de texto principal seja no mínimo 4.5:1. |
| RNF-02 | **Usabilidade** | Um usuário com baixo letramento digital deve conseguir completar a tarefa central (encontrar conteúdo / publicar) sem ajuda externa, mantendo a taxa de sucesso ≥ 70% no teste de usabilidade. |
| RNF-03 | **Desempenho** | As telas principais (Home, Explorar, Bíblia) devem carregar o conteúdo inicial em até 2 segundos em conexão móvel típica. |

---

## Rastreabilidade (pain point → solução)

| Pain point (Journey Map) | Persona | Épico | Evidência |
|--------------------------|---------|-------|-----------|
| Estado de aba/filtro só por cor | Nathan (daltônico) | Épico 1 | Achado Crítico #1 · WCAG 1.4.1 |
| Explorar 100% hashtags | Jhonatas | Épico 2 | Achado Crítico #2 |
| Tipos de publicação abstratos | Jhonatas | Épico 3 | Achado Crítico #3 |
