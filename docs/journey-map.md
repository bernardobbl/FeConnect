# Customer Journey Map — Fé Connect

Mapas da experiência atual do usuário ao longo do tempo, por persona, com fases, ações,
touchpoints, **curva emocional**, pain points e oportunidades.

> Os pain points marcados com 🔴 são os mais críticos e originam os Épicos do [Backlog](./backlog.md).
> Eles vêm da [Avaliação Heurística](https://docs.google.com/document/d/1OP4FQBM30pHHTsql8D_VDrsX-CNMu15wjYPbkcfQAqY/edit),
> dos [Achados Críticos por Persona](./pesquisa/Achados_Criticos_Fe_Connect.pdf) e do
> [Teste de Usabilidade no Maze](https://t.maze.co/529151728).

Legenda da curva emocional: 😄 satisfeito · 🙂 neutro-positivo · 😐 neutro · 😟 frustrado · 😣 muito frustrado

---

## Persona A — Jhonatas Bernardo

Agrônomo, 41–59 anos, vive no sítio, **baixo letramento digital**.
Cenário: instalou o Fé Connect por indicação da igreja e quer ler a Bíblia e acompanhar conteúdo cristão.

| Fase | 1. Descoberta / Instalação | 2. Primeiro acesso (Home) | 3. Explorar conteúdo | 4. Criar uma publicação | 5. Ler a Bíblia |
|------|----------------------------|---------------------------|----------------------|-------------------------|-----------------|
| **Ações** | Instala o app indicado por um irmão da igreja; abre pela primeira vez | Olha o feed, tenta entender o que fazer | Toca em "Explorar" buscando conteúdo devocional | Tenta postar um pedido de oração | Abre a aba Bíblia e procura um livro |
| **Touchpoints** | App Store / Play Store, tela inicial | Feed (Home), barra de navegação | Tela Explorar (hashtags) | Tela Nova Publicação | Tela Bíblia, busca/filtro |
| **Pensamentos** | "Será que vou conseguir usar?" | "Por onde eu começo?" | "Não entendo essas hashtags…" | "Qual a diferença entre Oração, Versículo e Reflexão?" | "Tem muita rolagem pra achar o livro" |
| **Curva emocional** | 🙂 | 😐 | 😣 | 😟 | 😐 |
| **Pain points** | Insegurança inicial com tecnologia | Falta de contexto/rótulo no feed (H1) | 🔴 **Explorar é 100% hashtags — opaco para quem não usa redes sociais; gera abandono** | 🔴 **Tipos de publicação abstratos, sem explicação nem passo a passo** | Cards grandes e ordem fixa dificultam localizar livros (H6/H8) |
| **Oportunidades** | Onboarding guiado simples | Rótulos de contexto ("Sugestão para você") | Modo de exploração por **categorias visuais** (Orações, Versículos, Reflexões) | **Wizard** de 2–3 passos com micro-textos e exemplos | Lista compacta + filtro Canônica/Alfabética + "Continuar lendo" |

**Resumo da jornada do Jhonatas:** começa esperançoso, mas a curva despenca em "Explorar" e "Criar",
exatamente as telas que assumem familiaridade com redes sociais. O risco é abandono na primeira sessão.

---

## Persona B — Nathan Bruno

Vendedor de carros, 19–25 anos, alta renda, **daltônico**, fé é parte central da identidade.
Cenário: usa o app no dia a dia para devocional e conexão cristã entre compromissos.

| Fase | 1. Acesso diário | 2. Navegação entre abas | 3. Filtrar na Bíblia | 4. Interagir no feed | 5. Voltar depois |
|------|------------------|-------------------------|----------------------|----------------------|------------------|
| **Ações** | Abre o app em um intervalo do trabalho | Alterna entre Home, Explorar, Bíblia, Perfil | Usa o filtro "Todos / Antigo / Novo" na Bíblia | Curte e comenta publicações | Reabre o app mais tarde para continuar |
| **Touchpoints** | Tela inicial | Barra de navegação inferior | Filtros/abas da Bíblia | PostCard (curtir, comentar) | Feed / histórico |
| **Pensamentos** | "Rápido, só uns minutos" | "Em que aba eu estou mesmo?" | "Qual filtro está selecionado?" | "Boa, gostei desse versículo" | "Onde parei?" |
| **Curva emocional** | 😄 | 😟 | 😟 | 🙂 | 😐 |
| **Pain points** | — | 🔴 **Estado ativo da aba indicado só pela cor azul — invisível para daltônico (WCAG 1.4.1)** | 🔴 **Filtro selecionado diferenciado só por cor — Nathan não distingue qual está ativo** | Feedback após ação poderia ser mais claro | Sem "continuar de onde parou" |
| **Oportunidades** | Manter acesso rápido | Indicador **não-cromático**: ícone preenchido vs. contorno, sublinhado, negrito | Mesmo padrão de estado não dependente de cor nos filtros | Feedback visual/textual após curtir/salvar | Seção "Continuar lendo" |

**Resumo da jornada do Nathan:** fluido na maior parte, mas trava sempre que o app comunica
**estado apenas por cor** — um problema de acessibilidade que afeta diretamente sua condição de daltônico.

---

## Clusters de pain points (base dos Épicos)

Os pain points críticos (🔴) se agrupam em três clusters, que viram os Épicos do backlog:

1. **Acessibilidade independente de cor** (Nathan): estado de aba e filtro comunicado só por cor.
2. **Descoberta de conteúdo sem depender de cultura de redes sociais** (Jhonatas): Explorar 100% hashtags.
3. **Criação de publicação guiada** (Jhonatas): tipos abstratos sem explicação nem passo a passo.

→ Ver [Backlog](./backlog.md).
