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
JWT_SECRET="seu-secret-jwt-aqui"
```

**Importante:** O `JWT_SECRET` é obrigatório para a autenticação funcionar. Use uma string segura e aleatória.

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

## 🔐 Autenticação

O sistema possui autenticação JWT implementada com as seguintes funcionalidades:

- **Login**: Autenticação de usuário
- **Logout**: Encerramento de sessão
- **Criar Conta**: Registro de novos usuários

**Importante sobre Compromissos:**
- Ao criar um compromisso, ele fica associado exclusivamente ao usuário autenticado
- O sistema identifica o usuário através do token JWT enviado na requisição
- Cada usuário só visualiza e gerencia seus próprios compromissos

### Endpoints de Autenticação

#### 1. Criar Conta
```http
POST /users/createUser
Content-Type: application/json

{
  "email": "danilo@gmail.com",
  "password": "senha123",
  "name": "Danilo Barros"
}
```

**Validações:**
- Todos os campos (`email`, `password`, `name`) são obrigatórios
- A senha deve ter pelo menos 6 caracteres
- **Não é permitido criar usuário com e-mail já cadastrado** - Se tentar cadastrar um e-mail que já existe no sistema, será retornado erro `409 Conflict` com a mensagem: `"E-mail já cadastrado"`

**Resposta de Sucesso:**
```json
{
  "message": "Conta criada com sucesso!"
}
```

**Resposta de Erro (E-mail já cadastrado):**
```json
{
  "statusCode": 409,
  "message": "E-mail já cadastrado"
}
```

#### 2. Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "danilo@gmail.com",
  "password": "senha123"
}
```

**Validações:**
- Os campos `email` e `password` são obrigatórios
- **Validação de credenciais**: O sistema verifica se o e-mail existe no banco de dados e se a senha informada corresponde à senha cadastrada
- **Proteção de segurança**: Para evitar que atacantes descubram quais e-mails estão cadastrados, o sistema retorna a mesma mensagem genérica `"Credenciais inválidas"` tanto quando:
  - O e-mail não existe no sistema
  - O e-mail existe mas a senha está incorreta

**Resposta de Sucesso:**
```json
{
  "access_token": "token-jwt-aqui",
  "user": {
    "id": "1",
    "name": "Danilo Barros"
  }
}
```

**Resposta de Erro (Credenciais inválidas):**
```json
{
  "statusCode": 401,
  "message": "Credenciais inválidas"
}
```

#### 3. Logout
```http
POST /auth/logout
Authorization: Bearer {token}
```

## 📡 Estrutura da API

### Base URL

http://localhost:3334

### Endpoints de Compromissos

**Nota:** Todos os endpoints de compromissos requerem autenticação via token JWT no header `Authorization: Bearer {token}`

#### 1. Criar Compromisso
```http
POST /commitments/createCommitment
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Reunião de equipe",
  "description": "Discussão sobre o projeto",
  "dateTime": "2024-12-25T10:00:00.000Z"
}
```

**Nota:** O compromisso será automaticamente associado ao usuário autenticado através do token JWT.

**Resposta:**

```json
{
  "message": "Compromisso criado com sucesso!"
}
```

#### 2. Listar Compromissos

```http
GET /commitments/getCommitments?page=1&pageSize=10&title=reunião&startDate=2024-01-01&endDate=2024-12-31
Authorization: Bearer {token}
```

**Nota:** Retorna apenas os compromissos do usuário autenticado.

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
Authorization: Bearer {token}
```

**Nota:** Só retorna o compromisso se ele pertencer ao usuário autenticado.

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
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Reunião atualizada",
  "description": "Nova descrição",
  "dateTime": "2024-12-26T14:00:00.000Z"
}
```

**Nota:** Só é possível atualizar compromissos que pertencem ao usuário autenticado.

**Resposta:**

```json
{
  "message": "Compromisso atualizado com sucesso!"
}
```

#### 5. Deletar Compromisso

```http
DELETE /commitments/deleteCommitment/:id
Authorization: Bearer {token}
```

**Nota:** Só é possível deletar compromissos que pertencem ao usuário autenticado.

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
│   │   ├── auth/
│   │   │   ├── controllers/
│   │   │   │   └── auth.controller.ts
│   │   │   ├── services/
│   │   │   │   └── auth.service.ts
│   │   │   ├── guards/
│   │   │   │   └── jwt.guards.ts
│   │   │   └── strategies/
│   │   │       └── jwt.strategy.ts
│   │   ├── users/
│   │   │   ├── controllers/
│   │   │   │   └── users.controller.ts
│   │   │   └── services/
│   │   │       └── users.service.ts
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

### User

- `id` (Int) - Identificador único (auto-incremento)
- `name` (String) - Nome do usuário (obrigatório)
- `email` (String) - E-mail do usuário (obrigatório, único)
- `password` (String) - Senha do usuário (obrigatório, criptografado)
- `createdAt` (DateTime) - Data de criação (automático)
- `updatedAt` (DateTime) - Data de atualização (automático)

### TokenAuth

- `id` (Int) - Identificador único (auto-incremento)
- `token` (String) - Token JWT (obrigatório, único)
- `userId` (Int) - ID do usuário associado (obrigatório, chave estrangeira)
- `createdAt` (DateTime) - Data de criação (automático)
- `expiresAt` (DateTime) - Data de expiração do token (obrigatório)

### Commitment

- `id` (Int) - Identificador único (auto-incremento)
- `title` (String) - Título do compromisso (obrigatório)
- `description` (String?) - Descrição do compromisso (opcional)
- `dateTime` (DateTime) - Data e hora do compromisso (obrigatório)
- `userId` (Int) - ID do usuário proprietário (obrigatório, chave estrangeira)
- `createdAt` (DateTime) - Data de criação (automático)
- `updatedAt` (DateTime) - Data de atualização (automático)

## 👤 Autor

Danilo Barros
