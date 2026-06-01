# Plano de Implementação — Fé Connect

## Visão Geral
App mobile de rede social cristã com 5 telas principais: Feed, Explorar, Criar Publicação, Bíblia e Perfil.

---

## Stack Tecnológica

- **React Native + Expo** (roda em iOS e Android com um único código)
- **React Navigation** (navegação entre telas)
- **Expo Vector Icons** (ícones)
- **AsyncStorage** (persistência local dos dados mock)
- Dados todos em **mock local** (sem backend por enquanto)

---

## Paleta de Cores

| Elemento                  | Cor         |
|---------------------------|-------------|
| Azul primário             | `#2563EB`   |
| Fundo geral               | `#FFFFFF`   |
| Texto principal           | `#1F2937`   |
| Texto secundário/cinza    | `#6B7280`   |
| Borda/separador           | `#E5E7EB`   |
| Fundo card AT (Antigo T.) | `#FEF3C7`   |
| Fundo card NT (Novo T.)   | `#DBEAFE`   |
| Ícone livro AT            | `#D97706`   |
| Ícone livro NT            | `#2563EB`   |
| Fundo dica azul clara     | `#EFF6FF`   |

---

## Estrutura de Pastas

```
FeConnect/
├── App.js                  ← entrada principal + navegação
├── src/
│   ├── data/
│   │   ├── posts.js        ← dados mock dos posts
│   │   ├── topics.js       ← tópicos em alta e sugestões
│   │   └── bible.js        ← livros da bíblia com capítulos
│   ├── screens/
│   │   ├── HomeScreen.js
│   │   ├── ExploreScreen.js
│   │   ├── CreateScreen.js
│   │   ├── BibleScreen.js
│   │   └── ProfileScreen.js
│   └── components/
│       ├── PostCard.js      ← card de post reutilizável
│       ├── BottomNav.js     ← barra de navegação inferior
│       └── BookCard.js      ← card de livro da bíblia
```

---

## Passo a Passo

### Passo 1 — Setup do Projeto

```bash
npx create-expo-app FeConnect
cd FeConnect
npx expo install @react-navigation/native @react-navigation/bottom-tabs
npx expo install react-native-screens react-native-safe-area-context
npx expo install @expo/vector-icons
```

---

### Passo 2 — Dados Mock (`src/data/`)

#### `posts.js`
Array com objetos de post contendo:
- `id`, `user` (nome, username, avatar), `timeAgo`
- `image` (URL de imagem de exemplo)
- `caption` (texto da publicação)
- `likes`, `comments`, `shares`
- `saved` (boolean)

Exemplo de post:
```js
{
  id: '1',
  user: { name: 'Maria Santos', username: '@maria.santos', avatar: 'https://i.pravatar.cc/150?img=47' },
  timeAgo: '2h',
  image: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=800',
  caption: 'Senhor, hoje venho a Ti com um coração grato. Obrigado por todas as bênçãos em minha vida. Que eu possa ser luz para aqueles que precisam. Amém 🙏',
  likes: 234, comments: 42, shares: 18, saved: false
}
```

#### `topics.js`
Array de tópicos em alta:
```js
[
  { id: '1', tag: '#OraçãoDaManhã', count: '2.3k publicações' },
  { id: '2', tag: '#Salmo23',       count: '1.8k publicações' },
  { id: '3', tag: '#FéEEsperança',  count: '1.5k publicações' },
  { id: '4', tag: '#VersículoDoDia',count: '3.2k publicações' },
  { id: '5', tag: '#TerçoMariano',  count: '987 publicações'  },
  { id: '6', tag: '#PalavraDeForça',count: '1.2k publicações' },
]
```

Array de sugestões para seguir:
```js
[
  { id: '1', name: 'Padre João', username: '@padre.joao', avatar: '...', following: false },
]
```

#### `bible.js`
Objeto com dois arrays (`antigoTestamento`, `novoTestamento`), cada livro com `id`, `name`, `chapters`.

Livros do Antigo Testamento (exibidos): Gênesis (50), Êxodo (40), Levítico (27), Números (36), Deuteronômio (34), Salmos (150), Provérbios (31), Isaías (66).

Livros do Novo Testamento (exibidos): Mateus (28), Marcos (16), Lucas (24), João (21), Atos, Romanos, etc.

---

### Passo 3 — Navegação (`App.js`)

Usar `createBottomTabNavigator` com 5 abas:

| Aba      | Ícone (Ionicons)    | Tela              |
|----------|---------------------|-------------------|
| Início   | `home`              | `HomeScreen`      |
| Explorar | `compass-outline`   | `ExploreScreen`   |
| Criar    | `add-circle`        | `CreateScreen`    |
| Bíblia   | `book-outline`      | `BibleScreen`     |
| Perfil   | `person-outline`    | `ProfileScreen`   |

- Aba ativa: cor `#2563EB`
- Aba inativa: cor `#6B7280`
- O ícone de "Criar" deve ser maior/azul preenchido para se destacar
- `tabBarShowLabel: true`, fundo branco, borda superior cinza claro

---

### Passo 4 — Componente `PostCard.js`

Estrutura visual:
```
┌─────────────────────────────────┐
│ [Avatar] Nome         @user · 2h│
│                                 │
│ [Imagem do post — full width]   │
│                                 │
│ ♡ 234   💬 42   ↗ 18      🔖  │
│                                 │
│ username Texto da legenda...    │
└─────────────────────────────────┘
```

Props: `post` (objeto completo do `posts.js`)

Comportamentos:
- Tap no coração → incrementa likes e muda cor para vermelho
- Tap no bookmark → alterna estado salvo (ícone preenchido/vazio)

---

### Passo 5 — Tela Início (`HomeScreen.js`)

Elementos:
- **Header**: texto "Fé Connect" à esquerda (bold) + ícone de sino à direita
- **Body**: `FlatList` vertical com `PostCard` para cada post
- Separador de 8px entre posts

```jsx
<View style={styles.header}>
  <Text style={styles.title}>Fé Connect</Text>
  <Ionicons name="notifications-outline" size={24} />
</View>
<FlatList data={posts} renderItem={({ item }) => <PostCard post={item} />} />
```

---

### Passo 6 — Tela Explorar (`ExploreScreen.js`)

Elementos:
1. **Search bar** no topo: input com ícone de lupa, placeholder "Buscar orações, versículos..."
   - Fundo cinza claro `#F3F4F6`, bordas arredondadas
2. **Seção "Tópicos em Alta"**: ícone de trending + título
   - Lista de tópicos: tag em azul `#2563EB` (bold) + contagem em cinza + ícone de trending arrow à direita
   - Separador entre itens
3. **Seção "Sugestões para Seguir"**: título + lista horizontal de perfis
   - Cada item: avatar + nome + username + botão "Seguir" (azul, pill shape)

---

### Passo 7 — Tela Criar (`CreateScreen.js`)

Elementos:
1. **Header**: botão "←" à esquerda + título "Nova Publicação" + botão "Publicar" à direita (azul, arredondado)
2. **Tipo de Publicação**: 3 botões segmentados — Oração | Versículo | Reflexão
   - Ativo: fundo azul + texto branco. Inativo: fundo branco + borda cinza
3. **Textarea**: "Compartilhe sua oração..." com borda cinza e contador "0 / 500 caracteres" no canto inferior direito
4. **Botões de ação**:
   - "Adicionar Imagem" (ícone de imagem + texto, borda cinza)
   - "Adicionar Referência Bíblica" (ícone de livro + texto, borda cinza)
5. **Caixa de Dicas**: fundo `#EFF6FF`, borda azul clara
   ```
   💡 Dicas:
   • Seja autêntico e respeitoso
   • Compartilhe com amor e compaixão
   • Inspire outros com suas palavras
   ```

---

### Passo 8 — Tela Bíblia (`BibleScreen.js`)

Elementos:
1. **Header**: botão "←" + título "Bíblia Sagrada"
2. **Search bar**: "Buscar livro..."
3. **Filtros**: Todos | Antigo Testamento | Novo Testamento (mesmo estilo segmentado da tela Criar)
4. **Seção Antigo Testamento**: título + grid 2 colunas
   - Card: fundo `#FEF3C7`, ícone livro laranja `#D97706`, nome do livro (bold), "X capítulos" em cinza
5. **Seção Novo Testamento**: título + grid 2 colunas
   - Card: fundo `#DBEAFE`, ícone livro azul `#2563EB`, mesmo layout

Lógica dos filtros:
- "Todos" → exibe as duas seções
- "Antigo Testamento" → exibe só a seção AT
- "Novo Testamento" → exibe só a seção NT

Lógica da busca: filtra livros pelo nome em tempo real.

---

### Passo 9 — Tela Perfil (`ProfileScreen.js`)

Elementos:
1. **Header**: título "Perfil" + ícone de engrenagem à direita
2. **Bloco do usuário**:
   - Avatar circular (80px)
   - Nome (bold, grande) + @username (cinza)
   - Bio: "Compartilhando fé, amor e esperança 🙏✨"
3. **Stats** em linha: `Publicações | Seguidores | Seguindo`
   - Número em bold + label em cinza abaixo
4. **Botões**: "Editar Perfil" (azul, metade da largura) + "Compartilhar Perfil" (branco com borda, metade da largura)
5. **Tabs**: Publicações | Salvos | Curtidos
   - Tab ativa: texto azul + linha azul embaixo
6. **Grid de posts** ou lista: reutiliza `PostCard` ou exibe thumbnails em grid 2 colunas

---

### Passo 10 — Polimento Visual

- Garantir `SafeAreaView` em todas as telas (respeitar notch do iPhone)
- `StatusBar` estilo `dark-content` (fundo branco)
- Tipografia consistente:
  - Título de tela: 18–20px, bold
  - Texto normal: 14–15px
  - Texto secundário/cinza: 12–13px
- Bordas arredondadas (`borderRadius`) de 8–12px nos cards e inputs
- Sombra suave nos cards (`elevation: 1` no Android, `shadowOpacity: 0.05` no iOS)

---

## Ordem de Implementação Sugerida

1. ✅ Setup do projeto e instalação de dependências
2. ✅ Criar arquivos de dados mock (`src/data/`)
3. ✅ Configurar navegação com `BottomTabNavigator` (`App.js`)
4. ✅ Criar `PostCard.js` (componente reutilizável)
5. ✅ Implementar `HomeScreen.js`
6. ✅ Implementar `ExploreScreen.js`
7. ✅ Implementar `CreateScreen.js`
8. ✅ Implementar `BibleScreen.js`
9. ✅ Implementar `ProfileScreen.js`
10. ✅ Polimento: espaçamentos, cores, fontes, SafeAreaView

---

## Observações Finais

- Todo o estado (likes, salvos, seguir) é **local por enquanto** — usar `useState`
- Imagens dos posts: usar URLs do Unsplash (gratuito, sem API key)
- Avatares: usar `https://i.pravatar.cc/150?img=N` para placeholder
- O protótipo não inclui telas de login/cadastro — começar direto no feed logado como "Maria Santos"
