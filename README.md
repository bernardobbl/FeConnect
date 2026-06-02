# Fé Connect 🙏

Rede social cristã desenvolvida em React Native com Expo. Permite compartilhar orações, versículos e reflexões com uma comunidade de fé.

## Telas

- **Início** — Feed com publicações da comunidade (curtir, comentar, compartilhar, salvar)
- **Explorar** — Tópicos em alta, busca e sugestões de perfis para seguir
- **Criar** — Nova publicação do tipo Oração, Versículo ou Reflexão
- **Bíblia** — Navegação pelos livros do Antigo e Novo Testamento com busca e filtros
- **Perfil** — Perfil do usuário com publicações, salvos e curtidos

## Stack

- [React Native](https://reactnative.dev/) + [Expo SDK 54](https://expo.dev/)
- [React Navigation v7](https://reactnavigation.org/) (Bottom Tabs)
- [@expo/vector-icons](https://icons.expo.fyi/) (Ionicons)

## Como rodar

### Pré-requisitos

- Node.js 18+
- [Expo Go](https://expo.dev/go) instalado no celular

### Instalação

```bash
git clone https://github.com/bernardobbl/FeConnect.git
cd FeConnect
npm install --legacy-peer-deps
npx expo start
```

Escaneie o QR code com o app **Expo Go** (Android) ou com a câmera do iPhone (iOS).

## Estrutura do projeto

```
FeConnect/
├── App.js                        # Entrada principal + navegação
├── src/
│   ├── data/
│   │   ├── posts.js              # Dados mock dos posts
│   │   ├── topics.js             # Tópicos em alta e sugestões
│   │   └── bible.js              # Livros da Bíblia
│   ├── components/
│   │   ├── PostCard.js           # Card de publicação reutilizável
│   │   ├── BookCard.js           # Card de livro da Bíblia
│   │   └── BottomTabBar.js       # Barra de navegação customizada
│   └── screens/
│       ├── HomeScreen.js
│       ├── ExploreScreen.js
│       ├── CreateScreen.js
│       ├── BibleScreen.js
│       └── ProfileScreen.js
└── assets/                       # Ícones e imagens do app
```

## Protótipo

Desenvolvido a partir do protótipo no [Figma](https://www.figma.com/proto/UjWu5HqQFZ4TlHjuDSyHFg/Fé-Connect).

## Documentação UX

Os artefatos de pesquisa e design do projeto estão em [`docs/`](./docs/README.md):

- [Protótipo (Figma)](https://www.figma.com/proto/UjWu5HqQFZ4TlHjuDSyHFg/F%C3%A9-Connect?node-id=0-1&t=drUMnhB4sqsJoa0l-1)
- [User Flow](https://www.figma.com/design/UjWu5HqQFZ4TlHjuDSyHFg/F%C3%A9-Connect?node-id=183-74&t=kva3SD1Yv1YR9HAx-0)
- [Avaliação Heurística (Anexo A)](https://docs.google.com/document/d/1OP4FQBM30pHHTsql8D_VDrsX-CNMu15wjYPbkcfQAqY/edit?usp=drivesdk)
- [Teste de Usabilidade (Maze)](https://t.maze.co/529151728)
- [Mini-Relatório de Usabilidade](https://docs.google.com/document/d/1vHM6QGvWqI8-XFzPdme4UAm5MEz18RLqmnpUjSK5xfo/edit?usp=drivesdk)
- Personas, Journey Map e Backlog — _a adicionar_

---

Desenvolvido por Bernardo Barcellos Leite
