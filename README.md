# 🎬 CineSenai

Site de cinema para consulta de filmes, escolha de sessões, reserva de assentos e gerenciamento de reservas, com cadastro e login de usuários.

Projeto desenvolvido no curso de React, com foco em componentes, rotas, estado, contexto e consumo de API.

---

## 📖 Sobre o projeto

O **CineSenai** simula o fluxo completo de compra de ingressos de um cinema:

1. O visitante navega pelo catálogo de filmes.
2. Escolhe um filme e uma sessão (sala, data e horário).
3. Seleciona as poltronas disponíveis na sala.
4. Faz login ou cadastro, se ainda não estiver autenticado.
5. Confirma a reserva e acompanha suas reservas na área **Minhas Reservas**, onde também pode cancelá-las.

---

## ✨ Funcionalidades

- **Catálogo de filmes** na página inicial, com busca por título ou descrição e filtro por gênero.
- **Detalhes do filme**, com sinopse, duração, gênero e avaliações.
- **Sessões** por filme ou por data, com sala, horário e preço do ingresso.
- **Mapa de assentos** organizado por fileiras, com assentos ocupados, selecionados e disponíveis.
- **Reserva de ingressos** para múltiplos assentos de uma vez.
- **Autenticação**: cadastro, login e logout.
- **Rotas protegidas**: somente usuários logados acessam reservas.
- **Minhas Reservas**: listagem e cancelamento das reservas do usuário.
- **Notificações (toasts)** para feedback das ações.
- **Área administrativa** (em desenvolvimento), restrita a usuários com cargo `ADMIN`.

---

## 🧰 Tecnologias

| Camada | Tecnologia |
|---|---|
| Interface | React 19 |
| Build e servidor de desenvolvimento | Vite 6 |
| Rotas | React Router DOM 7 |
| Estado global | Context API (`AuthContext`, `ToastContext`) |
| Comunicação com a API | Fetch API, centralizada em `src/services/api.js` |
| Qualidade de código | ESLint 9 |
| API simulada | Servidor Node.js sem dependências (`mock-server/`) |

---

## 🗺️ Páginas e rotas

| Rota | Página | Acesso |
|---|---|---|
| `/` | Catálogo de filmes (Home) | Público |
| `/filmes/:id` | Detalhes do filme e avaliações | Público |
| `/sessoes` | Sessões disponíveis | Público |
| `/login` | Login | Público |
| `/cadastro` | Cadastro de usuário | Público |
| `/reservas/nova/:sessaoId` | Seleção de assentos | Usuário logado |
| `/minhas-reservas` | Reservas do usuário | Usuário logado |
| `/admin` | Área administrativa (em breve) | Somente `ADMIN` |

---

## 📂 Estrutura do projeto

```
CursoReact/
└── cinesenai/
    ├── mock-server/        # API simulada para testes do front-end
    │   └── server.js
    ├── public/
    ├── src/
    │   ├── components/     # Navbar, Rodapé, FilmeCard, ProtectedRoute
    │   ├── context/        # AuthContext (login/logout) e ToastContext (mensagens)
    │   ├── pages/          # Telas da aplicação
    │   ├── services/
    │   │   └── api.js      # Todas as chamadas à API, em um só lugar
    │   ├── utils/          # Formatação de datas/preços e organização dos assentos
    │   ├── App.jsx         # Definição das rotas
    │   └── main.jsx        # Ponto de entrada da aplicação
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## 🚀 Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- [Git](https://git-scm.com/)

### 1. Clone o repositório

```bash
git clone https://github.com/santomoklucas-hue/CursoReact.git
cd CursoReact/cinesenai
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Inicie a API simulada (terminal 1)

```bash
npm run mock
```

O servidor sobe na porta **8080** e mantém os dados em memória. Ao reiniciá-lo, os dados voltam ao estado inicial.

### 4. Inicie o front-end (terminal 2)

```bash
npm run dev
```

Acesse **http://localhost:3000** no navegador.

> As requisições para `/api` são redirecionadas automaticamente para a porta 8080 pelo proxy configurado no `vite.config.js`.

---

## 🔑 Usuários de teste

| Perfil | E-mail | Senha |
|---|---|---|
| Administrador | `admin@cine.com` | `123456` |
| Usuário comum | `user@cine.com` | `123456` |

Também é possível criar uma conta pela tela de cadastro.

---

## 🔌 Endpoints da API

A API simulada implementa as seguintes rotas:

| Método | Rota | Descrição |
|---|---|---|
| POST | `/api/auth/login` | Autentica o usuário e retorna o token |
| POST | `/api/auth/cadastro` | Cria uma conta de usuário |
| GET | `/api/filmes` | Lista os filmes |
| GET | `/api/filmes/:id` | Detalhes de um filme |
| POST | `/api/filmes` | Cadastra um filme (ADMIN) |
| PUT | `/api/filmes/:id` | Atualiza um filme (ADMIN) |
| DELETE | `/api/filmes/:id` | Remove um filme (ADMIN) |
| POST | `/api/filmes/:id/imagem` | Envia a imagem do pôster (ADMIN) |
| DELETE | `/api/filmes/:id/imagem` | Remove a imagem do pôster (ADMIN) |
| GET | `/api/filmes/:id/avaliacoes` | Lista as avaliações de um filme |
| POST | `/api/filmes/:id/avaliacoes` | Cria uma avaliação |
| GET | `/api/salas` | Lista as salas |
| GET | `/api/salas/:id` | Detalhes de uma sala |
| POST | `/api/salas` | Cadastra uma sala (ADMIN) |
| DELETE | `/api/salas/:id` | Remove uma sala (ADMIN) |
| GET | `/api/sessoes` | Lista sessões (filtros `filmeId` ou `data`) |
| GET | `/api/sessoes/:id` | Detalhes de uma sessão |
| GET | `/api/sessoes/:id/assentos` | Assentos e disponibilidade da sessão |
| POST | `/api/sessoes` | Cadastra uma sessão (ADMIN) |
| DELETE | `/api/sessoes/:id` | Remove uma sessão (ADMIN) |
| POST | `/api/reservas` | Cria uma reserva com os assentos escolhidos |
| GET | `/api/reservas/minhas` | Reservas do usuário logado |
| DELETE | `/api/reservas/:id` | Cancela uma reserva |
| GET | `/api/admin/reservas` | Todas as reservas (ADMIN) |
| GET | `/api/admin/relatorios` | Relatório de receita e reservas (ADMIN) |
| PATCH | `/api/admin/usuarios/:id/promover` | Promove um usuário a administrador (ADMIN) |

As rotas protegidas exigem o cabeçalho `Authorization: Bearer <token>`, que é enviado automaticamente pelo `api.js` após o login.

---

## 🧠 Conceitos de React aplicados

- **Componentes funcionais** reutilizáveis, como `FilmeCard` e `ProtectedRoute`.
- **`useState`** para controlar formulários, assentos selecionados e dados carregados.
- **`useEffect`** para buscar dados da API ao abrir uma página.
- **Context API** para compartilhar o usuário logado (`AuthContext`) e as notificações (`ToastContext`) em toda a aplicação.
- **React Router** com rotas públicas, rotas protegidas e parâmetros de URL (`/filmes/:id`).
- **Separação de responsabilidades**: chamadas à API ficam em `services/`, funções auxiliares em `utils/`.

---

## 🛣️ Próximos passos

- [ ] Concluir a área administrativa (`/admin`)
- [ ] Cadastro e gerenciamento de salas e sessões pelo painel
- [ ] Integração com um back-end real, substituindo o mock
- [ ] Testes automatizados
- [ ] Deploy da aplicação

---

## 🤝 Como contribuir

1. Faça um *fork* do repositório;
2. Crie uma branch para a sua alteração (`git checkout -b feature/nova-funcionalidade`);
3. Faça o *commit* (`git commit -m "Descrição da mudança"`);
4. Envie a branch (`git push origin feature/nova-funcionalidade`);
5. Abra um *Pull Request*.

---

## 📚 Referências

- [Documentação do React](https://react.dev/learn)
- [Documentação do Vite](https://vitejs.dev/guide/)
- [Documentação do React Router](https://reactrouter.com/)

---

## 👤 Autor

Projeto desenvolvido por Lucas Cristovão de lima e Otavio Menezes durante o curso de React pelo Sennai, Proff Lucas Lacerda

---

## 📝 Licença

Este projeto é de uso educacional.
