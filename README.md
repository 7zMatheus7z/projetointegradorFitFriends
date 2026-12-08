<div align="center">

<br />

# 🌿 FitFriends

### *Conectando pessoas através do esporte e da saúde.*

<p>
  Plataforma Full Stack de comunidade esportiva e bem-estar para compartilhar rotinas na timeline,
  registrar treinos pessoais, cadastrar modalidades esportivas, descobrir parceiros de treino e organizar receitas saudáveis.
</p>

<br />

<p>
  <img src="https://img.shields.io/badge/React-19-214D40?style=for-the-badge&logo=react&logoColor=BCE8D5" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-087B59?style=for-the-badge&logo=vite&logoColor=FFFFFF" alt="Vite 8" />
  <img src="https://img.shields.io/badge/NestJS-12-214D40?style=for-the-badge&logo=nestjs&logoColor=BCE8D5" alt="NestJS 12" />
  <img src="https://img.shields.io/badge/TypeScript-6-087B59?style=for-the-badge&logo=typescript&logoColor=FFFFFF" alt="TypeScript 6" />
  <img src="https://img.shields.io/badge/TypeORM-1.1-4FAF8A?style=for-the-badge&logo=typeorm&logoColor=FFFFFF" alt="TypeORM" />
  <img src="https://img.shields.io/badge/MySQL-Database-214D40?style=for-the-badge&logo=mysql&logoColor=BCE8D5" alt="MySQL" />
  <img src="https://img.shields.io/badge/Swagger-OpenAPI-087B59?style=for-the-badge&logo=swagger&logoColor=FFFFFF" alt="Swagger OpenAPI" />
  <img src="https://img.shields.io/badge/Vitest-20%20Tests-4FAF8A?style=for-the-badge&logo=vitest&logoColor=FFFFFF" alt="Vitest" />
</p>

<br />

<p>
  <a href="#-sobre-o-projeto">Sobre</a> &nbsp;•&nbsp;
  <a href="#-funcionalidades">Funcionalidades</a> &nbsp;•&nbsp;
  <a href="#-tecnologias-utilizadas">Tecnologias</a> &nbsp;•&nbsp;
  <a href="#-arquitetura-e-estrutura-de-pastas">Arquitetura</a> &nbsp;•&nbsp;
  <a href="#-demonstração-e-telas">Demonstração</a> &nbsp;•&nbsp;
  <a href="#-instalação-e-configuração">Instalação</a> &nbsp;•&nbsp;
  <a href="#-endpoints-da-api">Endpoints</a> &nbsp;•&nbsp;
  <a href="#-banco-de-dados">Banco de Dados</a> &nbsp;•&nbsp;
  <a href="#-equipe-e-colaboradores">Equipe</a>
</p>

</div>

---

## 🌱 Sobre o projeto

O **FitFriends** (`projetointegradorFitFriends`) é uma aplicação web Full Stack desenvolvida como projeto integrador para aproximar pessoas interessadas em esportes, atividades físicas e hábitos saudáveis.

| Pilar | Descrição |
| :--- | :--- |
| **🎯 Problema** | Dificuldade de praticantes de atividades físicas em encontrar parceiros de treino com interesses esportivos em comum, manter registro organizado das próprias atividades e interagir com uma comunidade focada em saúde. |
| **🌿 Objetivo** | Facilitar o encontro de parceiros de treino, centralizar o registro de treinos e modalidades esportivas e promover a troca de experiências por meio de uma timeline interativa com curtidas e comentários. |
| **🧩 Solução** | Arquitetura desacoplada composta por uma **API REST** em **NestJS + TypeORM + MySQL** (`fitfriendbackend_ia`) integrada a uma **SPA** em **React + TypeScript + Vite** (`projetointegradorfrontend_ia/projetointegradorfrontend`). |

---

## 🏃 Funcionalidades

### 🖥️ Frontend (`projetointegradorfrontend_ia/projetointegradorfrontend`)

| Módulo | Rota | Funcionalidades implementadas |
| :--- | :---: | :--- |
| **💬 Timeline Comunitária** | `/` | Listagem de publicações do feed, criação de novos posts (usuários logados), botão de recarga, curtir/descurtir, visualização/criação/exclusão de comentários próprios e modais institucionais (*Quem Somos*, *Como Funciona*, *Central de Ajuda*, *Política de Privacidade* e *Termos de Uso*). |
| **🔑 Acesso e Conta** | `/login`<br>`/cadastro` | Cadastro de novos usuários (`POST /api/usuarios`), login com validação na API (`POST /api/usuarios/login`), persistência de sessão em `localStorage` (`fitfriends_usuario_logado`) e logout no cabeçalho (`Header`). |
| **🏋️ Treinos e Modalidades** | `/treino` | Listagem e cadastro de modalidades esportivas (`GET`/`POST /api/esportes`), registro de treinos a partir de um card de esporte ou formulário direto (`POST /api/treinos`) e listagem dos treinos registrados. |
| **👤 Perfil do Usuário** | `/usuario` | Exibição dos dados do usuário autenticado (`GET /api/usuarios/:id`), listagem dos seus treinos, edição inline da descrição (`PUT /api/treinos/:id`) e exclusão de treinos (`DELETE /api/treinos/:id`). |
| **🤝 Parceiros** | `/parceiros` | Listagem de parceiros do MySQL (`GET /api/parceiros`), busca textual por nome/esporte/cidade, filtros dinâmicos por modalidade no cliente e cadastro de novos parceiros (`POST /api/parceiros`). |
| **🧭 Página 404** | `*` | Tela dedicada (`NotFound`) para rotas inexistentes com link de retorno para a Home. |

### ⚙️ Backend (`fitfriendbackend_ia`)

| Domínio | Prefixo da API | Funcionalidades implementadas |
| :--- | :--- | :--- |
| **👤 Usuários** | `/api/usuarios` | Cadastro com validação e unicidade de e-mail, login com `bcrypt`, listagem, busca por UUID, atualização de dados, remoção do campo `senha` nas respostas e sincronização automática com `pessoas`. |
| **🪪 Pessoas** | `/api/pessoas` | Listagem, busca por UUID, cadastro independente e sincronização automática com `usuarios` na inicialização do módulo (`onModuleInit`) e em operações de usuário. |
| **💬 Timeline, Comentários e Curtidas** | `/api/timeline`<br>`/api/comentarios`<br>`/api/curtidas` | Feed ordenado com comentários e curtidas, criação de postagens, listagem/criação/remoção de comentários, listagem geral de comentários/curtidas e alternância curtir/descurtir com unicidade por usuário e postagem. |
| **🏋️ Treinos** | `/api/treinos` | CRUD completo (`POST`, `GET` com filtro opcional `?usuarioId=`, `GET /:id`, `PUT /:id`, `DELETE /:id`) vinculado a `Usuario`. |
| **🤝 Parceiros** | `/api/parceiros` | Listagem com filtros opcionais `?esporte=` e `?busca=`, cadastro e remoção por UUID. |
| **🏅 Esportes** | `/api/esportes` | Listagem ordenada por nome, cadastro com geração automática de `slug` único e remoção por ID. |
| **🥗 Receitas** | `/api/receitas` | Listagem, cadastro com `ingredientes` e `modoPreparo` em JSON (`simple-json`) e remoção por ID. |
| **📘 Documentação e Testes** | `/docs` | Swagger/OpenAPI interativo, coleção Postman (`postman/FitFriend.postman_collection.json`), 4 suítes unitárias (20 testes Vitest) e 1 teste de integração E2E com MySQL. |

<br />

> [!NOTE]
> ### 📌 Funcionalidades incompletas, parciais ou pendentes
>
> | Item | Situação real encontrada no código |
> | :--- | :--- |
> | **Página de Receitas (`src/pagina/Receitas.tsx`)** | Componente implementado consumindo `GET /api/receitas`, mas **não registrado nas rotas de `src/App.tsx`** nem no menu `Header`, e sem formulário de cadastro/exclusão na interface. |
> | **Autenticação JWT e Guards** | O Swagger configura `.addBearerAuth()` em `src/main.ts`, porém **não há emissão/validação de JWT nem Guards de autorização** no backend. Os endpoints estão abertos e a sessão do frontend fica apenas em `localStorage`. |
> | **Edição e exclusão de usuários** | O botão *"Atualizar Perfil"* em `/usuario` apenas recarrega os dados via `GET` (sem formulário conectado ao `PUT /api/usuarios/:id`). No backend, `apagaUsuario` existe no service, mas não há rota `DELETE /api/usuarios/:id` no controller. |
> | **Exclusão de recursos no Frontend** | `DELETE /api/parceiros/:id` e `DELETE /api/esportes/:id` existem no backend, mas não possuem botões de exclusão na interface. Não há endpoints de edição/exclusão de postagens (`tb_postagens`). |
> | **Validação `@SenhaForte` (`zxcvbn`)** | Aplicada somente em `alterUsuariodto` (`PUT /api/usuarios/:id`). No cadastro (`CriaUsuarioDTO` / `POST /api/usuarios`), aplica-se `@MinLength(6)`. |
> | **Arquivos legados / placeholders** | `src/componentes/Feed/index.tsx` contém apenas `export {}`; `src/database/database.providers.ts` está comentado; `src/modules/timeline/timeline.entity.ts` está vazio; `usuario.dto.ts` e `dto/novoUsuariodto.ts` não são usados pelos controllers ativos. |

---

## 🛠️ Tecnologias utilizadas

| Categoria | Stack e bibliotecas (`package.json`) |
| :--- | :--- |
| **Frontend** | ![React](https://img.shields.io/badge/React-^19.2.8-214D40?style=flat&logo=react&logoColor=BCE8D5) ![React Router](https://img.shields.io/badge/React_Router-^7.18.4-087B59?style=flat&logo=reactrouter&logoColor=FFFFFF) ![Vite](https://img.shields.io/badge/Vite-^8.2.0-4FAF8A?style=flat&logo=vite&logoColor=FFFFFF) ![TypeScript](https://img.shields.io/badge/TypeScript-~6.0.2-214D40?style=flat&logo=typescript&logoColor=BCE8D5) ![CSS3](https://img.shields.io/badge/CSS3-Estilos_Puros-087B59?style=flat&logo=css3&logoColor=FFFFFF) ![Fetch API](https://img.shields.io/badge/Fetch_API-Nativa-4FAF8A?style=flat) |
| **Backend** | ![NestJS](https://img.shields.io/badge/NestJS-^12.0.1-214D40?style=flat&logo=nestjs&logoColor=BCE8D5) ![Express](https://img.shields.io/badge/Platform_Express-^12.0.1-087B59?style=flat&logo=express&logoColor=FFFFFF) ![TypeScript](https://img.shields.io/badge/TypeScript-^6.0.2-4FAF8A?style=flat&logo=typescript&logoColor=FFFFFF) ![RxJS](https://img.shields.io/badge/RxJS-^7.8.1-214D40?style=flat&logo=reactivex&logoColor=BCE8D5) |
| **Banco de dados** | ![MySQL](https://img.shields.io/badge/MySQL-mysql2_^3.26.1-214D40?style=flat&logo=mysql&logoColor=BCE8D5) |
| **ORM** | ![TypeORM](https://img.shields.io/badge/TypeORM-^1.1.2-087B59?style=flat&logo=typeorm&logoColor=FFFFFF) ![NestJS TypeORM](https://img.shields.io/badge/@nestjs/typeorm-^12.0.2-4FAF8A?style=flat) |
| **Autenticação e segurança** | ![bcrypt](https://img.shields.io/badge/bcrypt-^6.0.0-214D40?style=flat) ![zxcvbn](https://img.shields.io/badge/zxcvbn-^4.4.2-087B59?style=flat) ![class-validator](https://img.shields.io/badge/class--validator-^0.15.1-4FAF8A?style=flat) ![class-transformer](https://img.shields.io/badge/class--transformer-^0.5.1-214D40?style=flat) ![CORS](https://img.shields.io/badge/CORS-Habilitado-087B59?style=flat) |
| **Ferramentas e qualidade** | ![Swagger](https://img.shields.io/badge/@nestjs/swagger-^12.0.2-214D40?style=flat&logo=swagger&logoColor=BCE8D5) ![Vitest](https://img.shields.io/badge/Vitest-^4.1.2-087B59?style=flat&logo=vitest&logoColor=FFFFFF) ![Supertest](https://img.shields.io/badge/Supertest-^7.0.0-4FAF8A?style=flat) ![Oxlint](https://img.shields.io/badge/Oxlint-Linter-214D40?style=flat) ![Prettier](https://img.shields.io/badge/Prettier-^3.4.2-087B59?style=flat&logo=prettier&logoColor=FFFFFF) ![UUID](https://img.shields.io/badge/uuid-^14.0.3-4FAF8A?style=flat) |

---

## 🏗️ Arquitetura e estrutura de pastas

### Fluxo da aplicação

```mermaid
flowchart LR
    subgraph CLIENT["🖥️ Frontend — React 19 + Vite (localhost:5173)"]
        UI["Páginas & Componentes<br/>(Home, Treino, Parceiros, Perfil, Login, Cadastro)"]
        LS["localStorage<br/>(fitfriends_usuario_logado)"]
        API["Cliente HTTP<br/>(src/services/api.ts)"]
        UI <--> LS
        UI --> API
    end

    subgraph SERVER["⚙️ Backend — NestJS 12 (localhost:3000)"]
        PIPE["CORS + Prefixo /api<br/>+ ValidationPipe Global"]
        SWAGGER["Swagger / OpenAPI<br/>(/docs)"]
        MODS["Módulos de Domínio<br/>(usuarios, pessoas, timeline, treinos,<br/>parceiros, esportes, receitas)"]
        ORM["TypeORM<br/>(autoLoadEntities + synchronize)"]
        PIPE --> MODS
        MODS --> ORM
    end

    subgraph DB["🗄️ Persistência"]
        MYSQL[("MySQL<br/>Banco: fitfriends")]
    end

    API -- "HTTP / JSON" --> PIPE
    ORM -- "mysql2" --> MYSQL

    classDef forest fill:#214D40,stroke:#087B59,color:#FFFFFF
    classDef dark fill:#087B59,stroke:#214D40,color:#FFFFFF
    classDef mid fill:#4FAF8A,stroke:#214D40,color:#FFFFFF
    classDef mint fill:#E8F6EF,stroke:#4FAF8A,color:#243B35

    class UI,MODS forest
    class PIPE,ORM,API dark
    class LS,SWAGGER mid
    class MYSQL forest
```

### Estrutura de pastas

```text
projetointegradorFitFriends/
├── README.md
├── fitfriendbackend_ia/                     # API REST em NestJS + TypeORM + MySQL
│   ├── .env.example                         # Modelo de variáveis de ambiente
│   ├── nest-cli.json
│   ├── package.json
│   ├── tsconfig.json
│   ├── vitest.config.ts                     # Configuração de testes unitários
│   ├── vitest.config.e2e.ts                 # Configuração de testes E2E
│   ├── postman/
│   │   └── FitFriend.postman_collection.json
│   ├── test/
│   │   └── app.e2e-spec.ts                  # Teste de integração completo com MySQL
│   └── src/
│       ├── main.ts                          # Bootstrap, ValidationPipe, CORS, /api e Swagger /docs
│       ├── app.module.ts                    # Módulo raiz agregando DatabaseModule e domínios
│       ├── database/
│       │   ├── database.module.ts           # Conexão TypeORM com MySQL
│       │   └── database.providers.ts        # Arquivo comentado (legado)
│       ├── module_esportes/                 # Modalidades esportivas (entity, DTO, controller, service)
│       └── modules/
│           ├── parceiros/                   # Parceiros de treino e locais
│           ├── pessoas/                     # Pessoas e sincronização automática com usuários
│           ├── receitas/                    # Receitas saudáveis
│           ├── timeline/                    # Postagens, comentários e curtidas
│           ├── treinos/                     # CRUD de treinos vinculados a usuários
│           └── usuarios/                    # Cadastro, login, atualização e validadores customizados
└── projetointegradorfrontend_ia/
    └── projetointegradorfrontend/           # SPA em React 19 + Vite 8 + TypeScript
        ├── index.html
        ├── package.json
        ├── tsconfig.json
        ├── public/                          # Arquivos estáticos
        └── src/
            ├── main.tsx                     # Inicialização React + BrowserRouter
            ├── App.tsx                      # Definição das rotas da SPA
            ├── componentes/
            │   ├── Header/                  # Navegação superior e sessão
            │   ├── Post/                    # Card de postagem com curtidas e comentários
            │   ├── Comentarios/             # Listagem, criação e remoção de comentários
            │   └── Feed/                    # Placeholder vazio
            ├── pagina/
            │   ├── Home/                    # Timeline principal e modais institucionais
            │   ├── Login/                   # Autenticação
            │   ├── Cadastro/                # Criação de conta
            │   ├── Usuario/                 # Perfil e edição/exclusão de treinos
            │   ├── Treino/                  # Modalidades e registro de treinos
            │   ├── Parceiros/               # Listagem, filtros e cadastro de parceiros
            │   ├── Receitas.tsx             # Listagem de receitas (não roteada em App.tsx)
            │   └── NotFound/                # Página 404
            ├── services/
            │   ├── api.ts                   # Cliente HTTP centralizado (VITE_API_URL)
            │   ├── usuarios.service.ts      # Persistência do usuário no localStorage
            │   ├── timeline.service.ts      # Wrappers de timeline, comentários e curtidas
            │   └── treinos.service.ts       # Wrappers de CRUD de treinos
            ├── stylo_css/
            │   └── stylo.css                # Folha de estilos principal
            └── types/                       # Tipagens TypeScript (feed.ts, index.ts)
```

---

## 🖼️ Demonstração e telas

> [!TIP]
> Ainda não há screenshots da aplicação salvos no repositório. Com os servidores locais em execução, todas as interfaces ativas podem ser exploradas diretamente pelo navegador nos endereços abaixo (e futuras capturas de tela podem ser versionadas em uma pasta `docs/`).

| Interface | Endereço local | O que apresenta |
| :--- | :--- | :--- |
| **Timeline FitFriends** | `http://localhost:5173/` | Feed de publicações, formulário de postagem, curtidas, comentários e modais institucionais |
| **Meus Treinos** | `http://localhost:5173/treino` | Cards de modalidades esportivas, cadastro de nova modalidade e registro/listagem de treinos |
| **Parceiros** | `http://localhost:5173/parceiros` | Busca de Fit Friends, filtros dinâmicos por modalidade e cadastro de parceiros |
| **Perfil** | `http://localhost:5173/usuario` | Resumo do usuário logado com edição e remoção de atividades registradas |
| **Login e Cadastro** | `http://localhost:5173/login` • `/cadastro` | Fluxo de criação de conta e início de sessão |
| **Swagger / OpenAPI** | `http://localhost:3000/docs` | Interface interativa para testar todos os 28 endpoints REST |

---

## 📋 Pré-requisitos

| Requisito | Versão recomendada | Observação |
| :--- | :--- | :--- |
| **Node.js** | `22.x LTS` ou superior *(mín. `20.12+`)* | Necessário para `process.loadEnvFile` nativo em `database.module.ts`, ESM (`nodenext`) e `@types/node` v24 |
| **npm** | `10.x` ou superior | Instalado junto com o Node.js |
| **MySQL** | `8.x` ou MariaDB compatível | Serviço ativo na porta `3306` (ex.: XAMPP, MySQL Server ou Docker) |
| **Git** | Qualquer versão recente | Para clonagem do repositório |

---

## ⚙️ Instalação e configuração

### 1. Clonar o repositório

```bash
git clone https://github.com/fsbianchi/projetointegradorFitFriends.git
cd projetointegradorFitFriends
```

### 2. Instalar as dependências

Instale separadamente no backend e no frontend:

```bash
# Backend
cd fitfriendbackend_ia
npm install

# Frontend (a partir da raiz do repositório)
cd ../projetointegradorfrontend_ia/projetointegradorfrontend
npm install
```

### 3. Configurar variáveis de ambiente

**Backend (`fitfriendbackend_ia`):** copie `.env.example` para `.env`:

```bash
cd fitfriendbackend_ia
cp .env.example .env
```

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=fitfriends
```

> Caso o `.env` não seja criado ou alguma variável seja omitida, `src/database/database.module.ts` e `src/main.ts` adotam esses mesmos valores padrão como fallback.

**Frontend (`projetointegradorfrontend_ia/projetointegradorfrontend`):** opcionalmente defina `VITE_API_URL` em um arquivo `.env` caso o backend rode em outro host/porta (padrão em `src/services/api.ts`: `http://localhost:3000/api`):

```env
VITE_API_URL=http://localhost:3000/api
```

### 4. Criar o banco de dados MySQL

Com o serviço MySQL iniciado, crie o schema `fitfriends` (ou o nome definido em `DB_NAME`):

```sql
CREATE DATABASE IF NOT EXISTS fitfriends
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
```

### 5. Migrations

O projeto **não utiliza migrations versionadas**. As tabelas e relacionamentos são criados e sincronizados automaticamente ao iniciar o backend via `synchronize: true` em `src/database/database.module.ts`.

---

## 🚀 Executando o projeto

Inicie o backend e o frontend em **dois terminais separados**, mantendo o MySQL em execução.

### Terminal 1 — Backend (`fitfriendbackend_ia`)

```bash
cd fitfriendbackend_ia
npm run start:dev
```

- **API REST:** `http://localhost:3000/api`
- **Swagger:** `http://localhost:3000/docs`

### Terminal 2 — Frontend (`projetointegradorfrontend_ia/projetointegradorfrontend`)

```bash
cd projetointegradorfrontend_ia/projetointegradorfrontend
npm run dev
```

- **Aplicação Web:** `http://localhost:5173`

### Scripts disponíveis

<details>
<summary><strong>📜 Ver todos os scripts do Backend e do Frontend</strong></summary>

#### Backend (`fitfriendbackend_ia/package.json`)

| Script | Comando | Finalidade |
| :--- | :--- | :--- |
| Desenvolvimento (watch) | `npm run start:dev` | Compila e reinicia automaticamente ao salvar arquivos |
| Execução simples | `npm run start` | Inicia o servidor NestJS sem watch |
| Debug | `npm run start:debug` | Inicia em modo watch com depuração |
| Build | `npm run build` | Compila o projeto em `dist/` |
| Produção | `npm run start:prod` | Executa `node dist/src/main.js` após o build |
| Testes unitários | `npm test` | Executa as 4 suítes unitárias com Vitest (`vitest run`) |
| Testes E2E | `npm run test:e2e` | Executa o fluxo integrado com MySQL (`vitest.config.e2e.ts`) |
| Cobertura | `npm run test:cov` | Executa testes com cobertura (`v8`) |
| Lint | `npm run lint` | Executa `oxlint --type-aware src/ test/` |
| Formatação | `npm run format` | Formata `src/` e `test/` com Prettier |

#### Frontend (`projetointegradorfrontend/package.json`)

| Script | Comando | Finalidade |
| :--- | :--- | :--- |
| Desenvolvimento | `npm run dev` | Inicia o servidor Vite com HMR |
| Build de produção | `npm run build` | Verifica tipos (`tsc -b`) e gera o bundle em `dist/` |
| Pré-visualização | `npm run preview` | Serve localmente o build gerado em `dist/` |
| Lint | `npm run lint` | Executa `oxlint src/` |

</details>

---

## 🔌 Endpoints da API

Todas as rotas utilizam o prefixo global `/api` (`src/main.ts`). O `ValidationPipe` global está ativo com `whitelist: true`, `forbidNonWhitelisted: true` e `transform: true` — propriedades não previstas nos DTOs retornam `400 Bad Request`.

> [!IMPORTANT]
> **Autenticação:** na implementação atual, **nenhum endpoint exige token JWT ou cabeçalho de autorização**.

### 👤 Usuários (`/api/usuarios`)

| Método | Rota | Finalidade | Parâmetros | Auth |
| :--- | :--- | :--- | :--- | :---: |
| `POST` | `/api/usuarios` | Cadastrar novo usuário e sincronizar em `pessoas` | Body (`CriaUsuarioDTO`) | Não |
| `POST` | `/api/usuarios/login` | Validar credenciais (`email` e `senha`) com `bcrypt` | Body (`Logindto`) | Não |
| `GET` | `/api/usuarios` | Listar todos os usuários (sem `senha`) | — | Não |
| `GET` | `/api/usuarios/:id` | Buscar usuário por UUID (sem `senha`) | Path: `id` | Não |
| `PUT` | `/api/usuarios/:id` | Atualizar dados de usuário e sincronizar em `pessoas` | Path: `id`, Body (`alterUsuariodto`) | Não |

<details>
<summary><strong>📄 Exemplos JSON — Usuários</strong></summary>

**`POST /api/usuarios`** — Requisição (`endereco` opcional; `senha` mín. 6 caracteres):
```json
{
  "nome": "Erica Ribeiro",
  "idade": 25,
  "cidade": "Bauru",
  "email": "erica.ribeiro@email.com",
  "telefone": "(14) 99999-9999",
  "senha": "minhaSenha123",
  "endereco": "Rua Exemplo, 123"
}
```
Resposta (`201 Created` — retorna `409 Conflict` para e-mail duplicado):
```json
{
  "message": "Cadastro efetuado com sucesso",
  "id": "0b6f1c1e-1f0e-4a3b-9a55-2f8d3c1d9e11"
}
```

**`POST /api/usuarios/login`** — Requisição:
```json
{
  "email": "erica.ribeiro@email.com",
  "senha": "minhaSenha123"
}
```
Resposta (`200 OK` — sucesso; em falha retorna `200 OK` com `"usuario": null`):
```json
{
  "message": "Login efetuado com sucesso",
  "usuario": {
    "id": "0b6f1c1e-1f0e-4a3b-9a55-2f8d3c1d9e11",
    "nome": "Erica Ribeiro",
    "email": "erica.ribeiro@email.com",
    "cidade": "Bauru"
  }
}
```

**`PUT /api/usuarios/:id`** — Todos os campos de `alterUsuariodto` são opcionais (`nome`, `idade`, `cidade`, `email`, `telefone`, `senha`, `endereco`). Quando `senha` é enviada, passa por `@SenhaForte` (`zxcvbn` com `score >= 3`).
Resposta (`200 OK`):
```json
{
  "message": "Usuário atualizado com sucesso",
  "id": "0b6f1c1e-1f0e-4a3b-9a55-2f8d3c1d9e11"
}
```

</details>

### 🪪 Pessoas (`/api/pessoas`)

| Método | Rota | Finalidade | Parâmetros | Auth |
| :--- | :--- | :--- | :--- | :---: |
| `GET` | `/api/pessoas` | Listar pessoas ordenadas por `dataCriacao DESC` | — | Não |
| `GET` | `/api/pessoas/:id` | Buscar pessoa por UUID (`404` se inexistente) | Path: `id` | Não |
| `POST` | `/api/pessoas` | Cadastrar pessoa sem vínculo obrigatório com usuário | Body (`CriaPessoaDTO`) | Não |

<details>
<summary><strong>📄 Exemplo JSON — Pessoas</strong></summary>

**`POST /api/pessoas`** — Requisição (`nome` e `email` obrigatórios; demais opcionais):
```json
{
  "nome": "Erica Ribeiro",
  "email": "erica.ribeiro@email.com",
  "idade": 25,
  "cidade": "Bauru",
  "telefone": "(14) 99999-9999",
  "endereco": "Rua Exemplo, 123"
}
```
Resposta (`201 Created`): objeto `Pessoa` completo (`409 Conflict` se e-mail duplicado).

</details>

### 💬 Timeline, Comentários e Curtidas (`/api/timeline`, `/api/comentarios`, `/api/curtidas`)

| Método | Rota | Finalidade | Parâmetros | Auth |
| :--- | :--- | :--- | :--- | :---: |
| `GET` | `/api/timeline` | Listar postagens com `listaComentarios` e `listaCurtidas` | — | Não |
| `POST` | `/api/timeline` | Criar uma nova postagem | Body (`CriaPostagemDTO`) | Não |
| `GET` | `/api/timeline/:postId/comentarios` | Listar comentários de uma postagem | Path: `postId` (int) | Não |
| `POST` | `/api/timeline/:postId/comentarios` | Adicionar comentário a uma postagem | Path: `postId`, Body (`CriaComentarioDTO`) | Não |
| `DELETE` | `/api/timeline/:postId/comentarios/:comentarioId` | Remover comentário (`204 No Content`) | Path: `postId`, `comentarioId` | Não |
| `GET` | `/api/timeline/:postId/curtidas` | Listar curtidas de uma postagem | Path: `postId` (int) | Não |
| `POST` | `/api/timeline/:postId/curtidas` | Alternar curtida (curtir/descurtir) | Path: `postId`, Body (`CurtirPostagemDTO`) | Não |
| `GET` | `/api/comentarios` | Listar todos os comentários registrados | — | Não |
| `GET` | `/api/curtidas` | Listar todas as curtidas registradas | — | Não |

<details>
<summary><strong>📄 Exemplos JSON — Timeline, Comentários e Curtidas</strong></summary>

**`POST /api/timeline`** — Requisição (`conteudo` máx. 500 caracteres; `avatar` opcional):
```json
{
  "usuarioId": "0b6f1c1e-1f0e-4a3b-9a55-2f8d3c1d9e11",
  "conteudo": "Treino de pernas concluído!"
}
```
Resposta (`201 Created`):
```json
{
  "id": 1,
  "usuarioId": "0b6f1c1e-1f0e-4a3b-9a55-2f8d3c1d9e11",
  "autor": "Erica Ribeiro",
  "avatar": null,
  "conteudo": "Treino de pernas concluído!",
  "curtidas": 0,
  "comentarios": 0,
  "data": "2026-12-06T01:00:00.000Z",
  "listaComentarios": [],
  "listaCurtidas": []
}
```

**`POST /api/timeline/:postId/comentarios`** — Requisição (`conteudo` máx. 500 caracteres):
```json
{
  "usuarioId": "0b6f1c1e-1f0e-4a3b-9a55-2f8d3c1d9e11",
  "conteudo": "Mandou muito bem no treino!"
}
```
Resposta (`201 Created`): objeto `Comentario` (`id`, `postagemId`, `usuarioId`, `pessoaId`, `autor`, `conteudo`, `data`).

**`POST /api/timeline/:postId/curtidas`** — Requisição:
```json
{
  "usuarioId": "0b6f1c1e-1f0e-4a3b-9a55-2f8d3c1d9e11"
}
```
Resposta (`200 OK` ao curtir; ao descurtir retorna `"curtido": false` sem o campo `curtida`):
```json
{
  "postagemId": 1,
  "usuarioId": "0b6f1c1e-1f0e-4a3b-9a55-2f8d3c1d9e11",
  "curtido": true,
  "totalCurtidas": 1,
  "curtida": {
    "id": 1,
    "postagemId": 1,
    "usuarioId": "0b6f1c1e-1f0e-4a3b-9a55-2f8d3c1d9e11",
    "pessoaId": "0b6f1c1e-1f0e-4a3b-9a55-2f8d3c1d9e11",
    "data": "2026-12-06T01:00:00.000Z"
  }
}
```

</details>

### 🏋️ Treinos (`/api/treinos`)

| Método | Rota | Finalidade | Parâmetros | Auth |
| :--- | :--- | :--- | :--- | :---: |
| `POST` | `/api/treinos` | Cadastrar treino vinculado a um usuário | Body (`CreateTreinoDto`) | Não |
| `GET` | `/api/treinos` | Listar todos os treinos ou filtrar por usuário | Query opcional: `usuarioId` | Não |
| `GET` | `/api/treinos/:id` | Buscar treino por UUID (`404` se inexistente) | Path: `id` | Não |
| `PUT` | `/api/treinos/:id` | Atualizar `titulo` e/ou `descricao` | Path: `id`, Body (`AlterTreinoDto`) | Não |
| `DELETE` | `/api/treinos/:id` | Remover treino (`204 No Content`) | Path: `id` | Não |

<details>
<summary><strong>📄 Exemplo JSON — Treinos</strong></summary>

**`POST /api/treinos`** — Requisição (`descricao` mín. 3 caracteres; `usuarioId` UUID v4):
```json
{
  "titulo": "Musculação",
  "descricao": "Treino de hipertrofia 4x por semana",
  "usuarioId": "9ef9f920-c451-4e86-ad02-275f482d329b"
}
```
Resposta (`201 Created`): objeto `Treino` com `id`, `titulo`, `descricao`, `dataCriacao` e `usuario` sanitizado (sem `senha`).

</details>

### 🤝 Parceiros (`/api/parceiros`)

| Método | Rota | Finalidade | Parâmetros | Auth |
| :--- | :--- | :--- | :--- | :---: |
| `GET` | `/api/parceiros` | Listar parceiros com filtros opcionais | Query opcionais: `esporte`, `busca` | Não |
| `POST` | `/api/parceiros` | Cadastrar novo parceiro | Body (`CriaParceiroDTO`) | Não |
| `DELETE` | `/api/parceiros/:id` | Remover parceiro (`204 No Content`) | Path: `id` (UUID) | Não |

<details>
<summary><strong>📄 Exemplo JSON — Parceiros</strong></summary>

**`POST /api/parceiros`** — Requisição (`cidade` e `descricao` opcionais):
```json
{
  "nome": "Arena Bauru",
  "esporte": "Futevôlei",
  "cidade": "Bauru",
  "descricao": "Quadras disponíveis para reserva."
}
```
Resposta (`201 Created`): objeto `Parceiro` (`id`, `nome`, `esporte`, `cidade`, `descricao`, `dataCriacao`).

</details>

### 🏅 Esportes (`/api/esportes`)

| Método | Rota | Finalidade | Parâmetros | Auth |
| :--- | :--- | :--- | :--- | :---: |
| `GET` | `/api/esportes` | Listar modalidades ordenadas por `nome ASC` | — | Não |
| `POST` | `/api/esportes` | Cadastrar modalidade (gera `slug` automaticamente) | Body (`CriaEsporteDTO`) | Não |
| `DELETE` | `/api/esportes/:id` | Remover modalidade (`204 No Content`) | Path: `id` (int) | Não |

<details>
<summary><strong>📄 Exemplo JSON — Esportes</strong></summary>

**`POST /api/esportes`** — Requisição (`slug` e `imagem` opcionais):
```json
{
  "nome": "Corrida",
  "slug": "corrida",
  "imagem": "https://exemplo.com/corrida.jpg"
}
```
Resposta (`201 Created`): objeto `Esporte` (`409 Conflict` se `nome` ou `slug` duplicados).

</details>

### 🥗 Receitas (`/api/receitas`)

| Método | Rota | Finalidade | Parâmetros | Auth |
| :--- | :--- | :--- | :--- | :---: |
| `GET` | `/api/receitas` | Listar receitas ordenadas por `dataCriacao DESC` | — | Não |
| `POST` | `/api/receitas` | Cadastrar nova receita saudável | Body (`CriaReceitaDTO`) | Não |
| `DELETE` | `/api/receitas/:id` | Remover receita (`204 No Content`) | Path: `id` (int) | Não |

<details>
<summary><strong>📄 Exemplo JSON — Receitas</strong></summary>

**`POST /api/receitas`** — Requisição (`imagem` opcional; mínimo 1 item em `ingredientes` e `modoPreparo`):
```json
{
  "nome": "Crepioca Recheada de Frango",
  "categoria": "Café da Manhã",
  "tempo": "10 min",
  "imagem": "https://exemplo.com/receita.jpg",
  "ingredientes": ["1 ovo", "2 colheres de tapioca"],
  "modoPreparo": ["Misture os ingredientes", "Asse na frigideira"]
}
```
Resposta (`201 Created`): objeto `Receita` completo.

</details>

---

## 🗄️ Banco de dados

- **SGBD:** MySQL (`mysql2`).
- **Estratégia de persistência:** TypeORM (`TypeOrmModule.forRootAsync` em `src/database/database.module.ts`) com `autoLoadEntities: true` e `synchronize: true`.

### Modelo Entidade-Relacionamento

```mermaid
erDiagram
    USUARIOS ||--o| PESSOAS : "sincroniza (CASCADE)"
    USUARIOS ||--o{ TB_TREINOS : "registra (CASCADE)"
    USUARIOS ||--o{ TB_POSTAGENS : "publica (CASCADE)"
    USUARIOS ||--o{ COMENTARIOS : "escreve (CASCADE)"
    USUARIOS ||--o{ CURTIDAS : "curte (CASCADE)"
    TB_POSTAGENS ||--o{ COMENTARIOS : "recebe (CASCADE)"
    TB_POSTAGENS ||--o{ CURTIDAS : "recebe (CASCADE)"
    PESSOAS ||--o{ COMENTARIOS : "referencia (SET NULL)"
    PESSOAS ||--o{ CURTIDAS : "referencia (SET NULL)"

    USUARIOS {
        uuid id PK
        string nome
        int idade
        string cidade
        string email UK
        string telefone
        string senha
        string endereco
    }

    PESSOAS {
        uuid id PK
        varchar usuarioId FK
        string nome
        int idade
        string cidade
        string email UK
        string telefone
        string endereco
        datetime dataCriacao
    }

    TB_TREINOS {
        uuid id PK
        varchar titulo
        text descricao
        datetime dataCriacao
        uuid usuarioId FK
    }

    TB_POSTAGENS {
        int id PK
        varchar usuarioId FK
        string autor
        varchar avatar
        text conteudo
        int curtidas
        int comentarios
        string data
    }

    COMENTARIOS {
        int id PK
        int postagemId FK
        varchar usuarioId FK
        varchar pessoaId FK
        varchar autor
        text conteudo
        string data
    }

    CURTIDAS {
        int id PK
        int postagemId FK
        varchar usuarioId FK
        varchar pessoaId FK
        string data
    }

    PARCEIROS {
        uuid id PK
        varchar nome
        varchar esporte
        varchar cidade
        text descricao
        datetime dataCriacao
    }

    ESPORTES {
        int id PK
        varchar nome UK
        varchar slug UK
        varchar imagem
        datetime dataCriacao
    }

    RECEITAS {
        int id PK
        varchar nome
        varchar categoria
        varchar tempo
        varchar imagem
        simple_json ingredientes
        simple_json modoPreparo
        datetime dataCriacao
    }
```

### Detalhamento das entidades

| Entidade | Tabela MySQL | PK | Restrições e observações |
| :--- | :--- | :--- | :--- |
| `Usuario` | `usuarios` | `uuid` | `email` único; `senha` armazenada como hash `bcrypt` |
| `Pessoa` | `pessoas` | `uuid` | `usuarioId` único (nullable, `ON DELETE CASCADE`) e `email` único |
| `Treino` | `tb_treinos` | `uuid` | Relação `ManyToOne` com `Usuario` (`ON DELETE CASCADE`) |
| `Postagem` | `tb_postagens` | `int` (auto) | FK `usuarioId` → `usuarios.id` (`ON DELETE CASCADE`) |
| `Comentario` | `comentarios` | `int` (auto) | FKs para `tb_postagens` (`CASCADE`), `usuarios` (`CASCADE`) e `pessoas` (`SET NULL`) |
| `Curtida` | `curtidas` | `int` (auto) | Índice único `UQ_curtidas_postagem_usuario (postagemId, usuarioId)` |
| `Parceiro` | `parceiros` | `uuid` | Entidade independente |
| `Esporte` | `esportes` | `int` (auto) | `nome` e `slug` únicos; entidade independente |
| `Receita` | `receitas` | `int` (auto) | `ingredientes` e `modoPreparo` em `simple-json`; entidade independente |

---

## 🔐 Autenticação e segurança

| Mecanismo | Implementação real no código |
| :--- | :--- |
| **Hash de senhas (`bcrypt`)** | Em `usuario.entity.ts`, `trocaSenha()` gera hash com `bcrypt.hashSync(senha, 10)` (10 salt rounds) e `login()` verifica com `bcrypt.compareSync(senha, this.senha)`. |
| **Omissão de senha** | `UsuarioController` e `TreinoService.sanitizarTreino()` removem o campo `senha` antes de retornar os dados nas respostas JSON. |
| **Força de senha (`zxcvbn`)** | O decorator `@SenhaForte` (`senhaValidainfo.ts`) exige `score >= 3` na atualização (`PUT /api/usuarios/:id`). No cadastro (`POST /api/usuarios`), aplica-se `@MinLength(6)`. |
| **Validação de entrada** | `ValidationPipe` global em `src/main.ts` com `whitelist: true`, `forbidNonWhitelisted: true` e `transform: true`. |
| **CORS** | Habilitado globalmente via `app.enableCors()` em `src/main.ts`. |
| **Sessão no frontend** | Após login válido, `{ id, nome, email, cidade }` é salvo em `localStorage` (`fitfriends_usuario_logado`) e o `usuarioId` é enviado nas requisições subsequentes. |
| **JWT e Guards** | **Não implementados no estado atual.** A chamada `.addBearerAuth()` no Swagger é declarativa e não aplica proteção real às rotas. |

---

## 📘 Documentação da API

A documentação interativa **Swagger / OpenAPI** está configurada em `src/main.ts` (`@nestjs/swagger`) e acessível com o backend ativo:

- **Swagger UI:** `http://localhost:3000/docs`
- **Tags disponíveis:** `usuarios`, `pessoas`, `treinos`, `esportes`, `parceiros`, `receitas`, `timeline`, `comentarios` e `curtidas`
- **Coleção Postman:** `fitfriendbackend_ia/postman/FitFriend.postman_collection.json`

---

## 👥 Equipe e colaboradores

<div align="center">

<table>
  <tr>
    <td align="center" width="180">
      <a href="https://github.com/fsbianchi">
        <img src="https://github.com/fsbianchi.png?size=96" width="84" alt="Felipe Bianchi" /><br />
        <sub><b>Felipe Bianchi</b></sub>
      </a><br />
      <img src="https://img.shields.io/badge/@fsbianchi-214D40?style=flat" alt="@fsbianchi" />
    </td>
    <td align="center" width="180">
      <a href="https://github.com/ericaribeiroesr-sketch">
        <img src="https://github.com/ericaribeiroesr-sketch.png?size=96" width="84" alt="Erica Ribeiro" /><br />
        <sub><b>Erica Ribeiro</b></sub>
      </a><br />
      <img src="https://img.shields.io/badge/@ericaribeiroesr--sketch-087B59?style=flat" alt="@ericaribeiroesr-sketch" />
    </td>
    <td align="center" width="180">
      <a href="https://github.com/z7MARQUES7z">
        <img src="https://github.com/z7MARQUES7z.png?size=96" width="84" alt="Matheus" /><br />
        <sub><b>Matheus</b></sub>
      </a><br />
      <img src="https://img.shields.io/badge/@z7MARQUES7z-4FAF8A?style=flat" alt="@z7MARQUES7z" />
    </td>
    <td align="center" width="180">
      <a href="https://github.com/miibertaglia">
        <img src="https://github.com/miibertaglia.png?size=96" width="84" alt="Mirian Bertaglia" /><br />
        <sub><b>Mirian Bertaglia</b></sub>
      </a><br />
      <img src="https://img.shields.io/badge/@miibertaglia-214D40?style=flat" alt="@miibertaglia" />
    </td>
  </tr>
</table>

</div>

---

## 📄 Licença

Não há um arquivo `LICENSE` definido na raiz do repositório. O arquivo `fitfriendbackend_ia/package.json` declara `"license": "UNLICENSED"` e `"private": true` (projeto privado/acadêmico, sem licença open-source atribuída).

---

<div align="center">
  <sub>🌿 <strong>FitFriends</strong> — Conectando pessoas através do esporte e da saúde.</sub>
</div>
