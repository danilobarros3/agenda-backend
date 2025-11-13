# Agenda Backend

Backend desenvolvido em NestJS para gerenciamento de agenda e compromissos. API REST completa com operações CRUD para gerenciar compromissos.

## 🚀 Tecnologias Utilizadas

- **[NestJS](https://nestjs.com/)**
- **[TypeScript](https://www.typescriptlang.org/)**
- **[Prisma](https://www.prisma.io/)**
- **[MySQL](https://www.mysql.com/)**
- **[Docker](https://www.docker.com/)**
- **[Docker Compose](https://docs.docker.com/compose/)**

## 📋 Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [npm](https://www.npmjs.com/)
- [Docker](https://www.docker.com/) e [Docker Compose](https://docs.docker.com/compose/)

## 🔧 Instalação

1. Clone o repositório:

```bash
git clone https://github.com/danilobarros3/agenda-backend
cd agenda-backend
```

2. Instale as dependências:

```bash
npm install
```

3. Configure as variáveis de ambiente:
   Crie um arquivo `.env` na raiz do projeto com o seguinte conteúdo:

```env
DATABASE_URL=""
PORT=3334
```

## 🗄️ Configuração do Banco de Dados

1. Inicie o banco de dados MySQL usando Docker Compose:

```bash
docker-compose up -d
```

Isso irá iniciar um container MySQL na porta `3307`.

2. Execute as migrações do Prisma:

```bash
npx prisma migrate dev
```

3. (Opcional) Gere o cliente Prisma:

```bash
npx prisma generate
```

## 🏃 Como Executar

### Modo Desenvolvimento

```bash
npm run start:dev
```

O servidor estará rodando em `http://localhost:3334`

```
## 📡 Estrutura da API

### Base URL
```

http://localhost:3334

````

### Endpoints

#### 1. Criar Compromisso
```http
POST /commitments/createCommitment
Content-Type: application/json

{
  "title": "Reunião de equipe",
  "description": "Discussão sobre o projeto",
  "dateTime": "2024-12-25T10:00:00.000Z"
}
````

**Resposta:**

```json
{
  "message": "Compromisso criado com sucesso!"
}
```

#### 2. Listar Compromissos

```http
GET /commitments/getCommitments?page=1&pageSize=10&title=reunião&startDate=2024-01-01&endDate=2024-12-31
```

**Parâmetros de Query (opcionais):**

- `page` - Número da página (padrão: 1)
- `pageSize` - Itens por página (padrão: 10)
- `title` - Filtrar por título (busca parcial)
- `startDate` - Data inicial para filtrar (formato: YYYY-MM-DD)
- `endDate` - Data final para filtrar (formato: YYYY-MM-DD)

**Resposta:**

```json
{
  "commitments": [
    {
      "id": 1,
      "title": "Reunião de equipe",
      "description": "Discussão sobre o projeto",
      "dateTime": "2024-12-25T10:00:00.000Z",
      "createdAt": "2024-12-20T08:00:00.000Z",
      "updatedAt": "2024-12-20T08:00:00.000Z"
    }
  ],
  "total": 1,
  "totalPages": 1,
  "currentPage": 1
}
```

#### 3. Buscar Compromisso por ID

```http
GET /commitments/getCommitment/:id
```

**Resposta:**

```json
{
  "id": 1,
  "title": "Reunião de equipe",
  "description": "Discussão sobre o projeto",
  "dateTime": "2024-12-25T10:00:00.000Z",
  "createdAt": "2024-12-20T08:00:00.000Z",
  "updatedAt": "2024-12-20T08:00:00.000Z"
}
```

#### 4. Atualizar Compromisso

```http
PUT /commitments/updateCommitment/:id
Content-Type: application/json

{
  "title": "Reunião atualizada",
  "description": "Nova descrição",
  "dateTime": "2024-12-26T14:00:00.000Z"
}
```

**Resposta:**

```json
{
  "message": "Compromisso atualizado com sucesso!"
}
```

#### 5. Deletar Compromisso

```http
DELETE /commitments/deleteCommitment/:id
```

**Resposta:**

```json
{
  "message": "Compromisso deletado com sucesso!"
}
```

## 📁 Estrutura do Projeto

```
agenda-backend/
├── src/
│   ├── modules/
│   │   └── commitments/
│   │       ├── controllers/
│   │       │   └── commitments.controller.ts
│   │       ├── services/
│   │       │   └── commitments.service.ts
│   │       └── types/
│   │           └── types.ts
│   ├── prisma/
│   │   └── prisma.service.ts
│   ├── app.module.ts
│   └── main.ts
├── prisma/
│   └── schema.prisma
├── docker-compose.yml
├── package.json
└── README.md
```

## 📝 Modelo de Dados

### Commitment

- `id` (Int) - Identificador único (auto-incremento)
- `title` (String) - Título do compromisso (obrigatório)
- `description` (String?) - Descrição do compromisso (opcional)
- `dateTime` (DateTime) - Data e hora do compromisso (obrigatório)
- `createdAt` (DateTime) - Data de criação (automático)
- `updatedAt` (DateTime) - Data de atualização (automático)

## 👤 Autor

Desenvolvido por Danilo Barros
