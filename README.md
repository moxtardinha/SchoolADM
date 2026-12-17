# Sistema Escolar

Backend de um sistema de administração escolar, desenvolvido para centralizar e facilitar o gerenciamento de informações acadêmicas e administrativas.

O projeto tem como objetivo oferecer funcionalidades para gerenciamento de alunos, professores, diretores, turmas, frequências e ocorrências escolares.

## Tecnologias

- Node.js
- TypeScript
- Express
- MySQL
- Docker
- Git

## Funcionalidades

- [x] Cadastro e gerenciamento de alunos.
- [x] Cadastro e gerenciamento de professores.
- [x] Cadastro e gerenciamento de diretores.
- [x] Gerenciamento de turmas.
- [x] Autenticação e controle de permissões.
- [x] Vínculo de professores com turmas.
- [x] Registro de frequência dos alunos.
- [x] Gerenciamento de ocorrências escolares.
- [ ] Upload de foto do aluno.
- [ ] Extração de informações de documentos utilizando IA (OCR).

## Estrutura do projeto

```text
src/
├── config/
├── controllers/
├── middlewares/
├── repositories/
├── routes/
├── scripts/
├── services/
├── types/
├── utils/
└── index.ts
```

### Organização

- **Controllers:** recebem e respondem às requisições HTTP.
- **Services:** concentram as regras de negócio.
- **Repositories:** responsáveis pela comunicação com o banco de dados.
- **Types:** definem as interfaces e tipagens utilizadas no projeto.
- **Middlewares:** executam verificações durante o processamento das requisições (autenticação e permissão).
- **Scripts:** rotinas executadas fora da API, como a criação do primeiro diretor.
- **Config:** concentra configurações e conexões externas.

---

# API Escola: Documentação das Rotas

Base URL (local): `http://localhost:3000`

## Acesso e autenticação

> **Todas as rotas da API exigem autenticação.** As únicas exceções são as rotas de `/auth` que **não** são de cadastro: o login e o logout.

> **Primeiro acesso:** o sistema possui um script inicial (`InitialRegistes.ts`) que cadastra o **primeiro diretor**. Esse diretor é quem gerencia o cadastro de todos os outros usuários (diretores e professores), além de ativá-los e inativá-los. Não existe cadastro público.

A API usa JWT guardado no cookie `auth_token` (`httpOnly`, validade de 2h). O cookie é criado no login e enviado automaticamente nas requisições seguintes. Em clientes de navegador, use `credentials: "include"`.

Níveis de acesso usados abaixo:

- **Público:** sem login. Existe apenas para login e logout.
- **Logado:** qualquer professor ou diretor ativo.
- **Diretor:** somente diretor ativo.

Todo cadastro de professor ou diretor nasce **inativo** (`ativo=false`) e só consegue logar depois de ser ativado por um diretor.

A autenticação é conferida no banco a cada requisição: se um usuário for inativado, perde o acesso na hora, mesmo com o token ainda válido.

## Formatos e regras gerais

| Campo | Regra |
|---|---|
| `cpf` | 11 dígitos, sem máscara, válido |
| `telefone` | 11 dígitos, celular brasileiro com DDD, sem máscara |
| `email` | formato válido |
| `nome` | mínimo de 5 caracteres (turma: 2 a 100) |
| `senha` | mínimo de 5 caracteres |
| `dataNascimento` | `"YYYY-MM-DD"`, não pode ser futura |
| `endereco` | objeto com `rua`, `bairro` e `cidade` |

Respostas de erro: `401` para não autenticado ou login inválido, `403` para acesso negado e `500` para os demais erros (validação inclusa, por enquanto).

---

## Auth (`/auth`)

| Método | Rota | Acesso | Body | Descrição |
|---|---|---|---|---|
| POST | `/auth/login/diretor` | Público | `{ "cpf", "senha" }` | Login de diretor, define o cookie |
| POST | `/auth/login/professor` | Público | `{ "cpf", "senha" }` | Login de professor, define o cookie |
| POST | `/auth/logout` | Público | nenhum | Remove o cookie |
| GET | `/auth/pendentes/diretores` | Diretor | nenhum | Lista diretores aguardando ativação |
| GET | `/auth/pendentes/professores` | Diretor | nenhum | Lista professores aguardando ativação |
| PATCH | `/auth/diretores/ativar` | Diretor | `{ "cpf" }` | Ativa um diretor |
| PATCH | `/auth/diretores/inativar` | Diretor | `{ "cpf" }` | Inativa um diretor (não permite inativar o último ativo) |
| PATCH | `/auth/professores/ativar` | Diretor | `{ "cpf" }` | Ativa um professor |
| PATCH | `/auth/professores/inativar` | Diretor | `{ "cpf" }` | Inativa um professor |

O login limita 10 tentativas falhas por IP a cada 15 minutos. A mensagem de falha é sempre "CPF ou senha inválidos", inclusive para conta inativa.

---

## Alunos (`/alunos`)

Todas as rotas exigem login.

| Método | Rota | Body | Descrição |
|---|---|---|---|
| POST | `/alunos` | aluno completo | Cria aluno (`201`) |
| GET | `/alunos` | nenhum | Lista todos |
| GET | `/alunos/:id` | nenhum | Busca por id |
| PUT | `/alunos/:id` | aluno completo | Atualiza (o id vem da URL) |
| PATCH | `/alunos/turma?id=1&idTurma=1` | nenhum | Atribui o aluno a uma turma |
| DELETE | `/alunos/:id` | nenhum | Remove o aluno |

Body de aluno:

```json
{
  "nome": "Ana Beatriz Ferreira",
  "cpf": "99351819019",
  "telefone": "16991230006",
  "email": "ana.ferreira@teste.com",
  "dataNascimento": "2010-03-14",
  "endereco": { "rua": "Rua Goiás", "bairro": "Ipiranga", "cidade": "Ribeirão Preto" }
}
```

---

## Professores (`/professores`)

Todas as rotas exigem login. O cadastro é feito por um diretor.

| Método | Rota | Acesso | Body | Descrição |
|---|---|---|---|---|
| POST | `/professores` | Diretor | professor + `senha` | Cadastra (nasce inativo) |
| GET | `/professores` | Diretor | nenhum | Lista todos |
| GET | `/professores/:id` | Dono ou diretor | nenhum | Busca por id |
| PUT | `/professores/:id` | Dono ou diretor | professor, sem `senha` | Atualiza dados |
| PATCH | `/professores/:id/senha` | Dono ou diretor | `{ "senha" }` | Troca a senha |
| DELETE | `/professores/:id` | Diretor | nenhum | Remove o professor |

Body de professor:

```json
{
  "nome": "Carlos Eduardo Lima",
  "cpf": "52601815906",
  "telefone": "16991230001",
  "email": "carlos.lima@teste.com",
  "senha": "senha123",
  "endereco": { "rua": "Rua das Acácias", "bairro": "Jardim Paulista", "cidade": "Ribeirão Preto" }
}
```

---

## Diretores (`/diretores`)

Todas as rotas exigem **diretor** logado.

| Método | Rota | Body | Descrição |
|---|---|---|---|
| POST | `/diretores` | diretor + `senha` | Cadastra (nasce inativo) |
| GET | `/diretores` | nenhum | Lista todos |
| GET | `/diretores/:id` | nenhum | Busca por id |
| PUT | `/diretores/:id` | diretor, sem `senha` | Atualiza dados |
| PATCH | `/diretores/:id/senha` | `{ "senha" }` | Troca a senha |
| DELETE | `/diretores/:id` | nenhum | Remove o diretor |

O body de diretor é igual ao de professor.

---

## Turmas (`/turmas`)

Todas as rotas exigem login. Leitura para qualquer usuário logado, escrita somente para diretor.

| Método | Rota | Acesso | Body | Descrição |
|---|---|---|---|---|
| POST | `/turmas` | Diretor | `{ "nome", "ano" }` | Cria turma |
| GET | `/turmas` | Logado | nenhum | Lista todas |
| GET | `/turmas/:id` | Logado | nenhum | Busca por id |
| PUT | `/turmas/:id` | Diretor | `{ "nome", "ano" }` | Atualiza turma |
| DELETE | `/turmas/:id` | Diretor | nenhum | Remove a turma |

Exemplo: `{ "nome": "1º A", "ano": 2026 }`. O `ano` é um inteiro entre 2000 e o ano atual + 1.

---
---

## Ocorrências (`/ocorrencias`)

Todas as rotas exigem login. O `professorId` nunca vai no body: ele é preenchido pelo servidor a partir do token de quem está logado.

| Método | Rota | Acesso | Body | Descrição |
|---|---|---|---|---|
| POST | `/ocorrencias` | Logado (professor) | ocorrência completa | Registra uma ocorrência (`201`) |
| GET | `/ocorrencias` | Diretor | nenhum | Lista todas |
| GET | `/ocorrencias/aluno/:alunoId` | Logado | nenhum | Lista as ocorrências de um aluno |
| GET | `/ocorrencias/:id` | Logado | nenhum | Busca por id |
| PUT | `/ocorrencias/:id` | Logado | `{ "titulo", "descricao", "tipo" }` | Atualiza título, descrição e tipo |
| DELETE | `/ocorrencias/:id` | Diretor | nenhum | Remove a ocorrência |

Body de ocorrência:

```json
{
  "alunoId": 1,
  "turmaId": 1,
  "titulo": "Conversa em sala",
  "descricao": "Aluno conversou durante a explicação.",
  "tipo": "DISCIPLINAR"
}
```

| Campo | Regra |
|---|---|
| `tipo` | `DISCIPLINAR`, `PEDAGOGICA`, `POSITIVA` ou `OUTRA` |
| `titulo` | 3 a 150 caracteres |
| `descricao` | 5 a 2000 caracteres |
| `alunoId`, `turmaId` | inteiros positivos de registros existentes |

No PUT, aluno, turma, professor e data da ocorrência não mudam. As respostas de leitura usam os nomes das colunas do banco (`aluno_id`, `turma_id`, `professor_id`, `data_ocorrencia`).

---

## Frequências (`/frequencias`)

Todas as rotas exigem login.

| Método | Rota | Acesso | Body | Descrição |
|---|---|---|---|---|
| POST | `/frequencias` | Logado | frequência completa | Lança a frequência de um aluno (`201`) |
| GET | `/frequencias` | Diretor | nenhum | Lista todas |
| GET | `/frequencias/aluno/:alunoId` | Logado | nenhum | Lista as frequências de um aluno |
| GET | `/frequencias/:id` | Logado | nenhum | Busca por id |
| PUT | `/frequencias/:id` | Logado | `{ "status" }` | Corrige o status |
| DELETE | `/frequencias/:id` | Diretor | nenhum | Remove o registro |

Body de frequência:

```json
{
  "alunoId": 1,
  "turmaId": 1,
  "materiaId": 1,
  "dataAula": "2026-03-10",
  "status": "FALTA"
}
```

| Campo | Regra |
|---|---|
| `status` | `PRESENTE`, `FALTA` ou `JUSTIFICADA` |
| `dataAula` | `"YYYY-MM-DD"`, não pode ser futura |
| `alunoId`, `turmaId`, `materiaId` | inteiros positivos de registros existentes |

No PUT só o `status` muda. Aluno, turma, matéria e data ficam fixos para preservar o histórico.

---

## Vínculo professor-turma (`/professores-turmas`)

Todas as rotas exigem **diretor** logado.

| Método | Rota | Body | Descrição |
|---|---|---|---|
| POST | `/professores-turmas` | `{ "professorId", "turmaId" }` | Vincula um professor a uma turma (`201`) |
| GET | `/professores-turmas` | nenhum | Lista todos os vínculos |
| GET | `/professores-turmas/turma/:turmaId` | nenhum | Lista os professores de uma turma |
| GET | `/professores-turmas/professor/:professorId` | nenhum | Lista as turmas de um professor |
| DELETE | `/professores-turmas/:professorId/:turmaId` | nenhum | Desfaz o vínculo |

Não existe atualização: para trocar um professor de turma, desvincule e vincule de novo. O mesmo par não pode ser cadastrado duas vezes.

---

## Fluxo de primeiro uso

1. Configurar as variáveis `SEED_*` no `.env` e rodar o script inicial para criar o primeiro diretor (já ativo).
2. Fazer login em `POST /auth/login/diretor`.
3. Como diretor, cadastrar professores, outros diretores, alunos e turmas.
4. Listar pendentes em `/auth/pendentes/professores` e ativar com `PATCH /auth/professores/ativar`.
5. O professor ativado já consegue logar em `/auth/login/professor`.

---

## Banco de dados

O projeto utiliza MySQL para armazenamento das informações.

A modelagem contempla relacionamentos entre alunos, professores e turmas, além de tabelas específicas para controle de frequência e ocorrências.

## Executando o projeto

### Requisitos

- Node.js
- npm
- MySQL ou Docker

### Instalação

```bash
git clone <URL_DO_REPOSITORIO>
cd backend
npm install
```

### Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto, seguindo o modelo de `.env.example`. As principais variáveis:

| Variável | Uso |
|---|---|
| `PORT` | Porta da API |
| `FRONTENDORIGIN` | Origem permitida no CORS |
| `JWTSECRET` | Chave de assinatura do JWT (mínimo de 32 caracteres) |
| `DB_HOST`, `DB_PORT`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_DATABASE` | Conexão com o MySQL |
| `SEED_NOME`, `SEED_CPF`, `SEED_TELEFONE`, `SEED_EMAIL`, `SEED_SENHA` | Dados do primeiro diretor, usados só pelo script inicial |

### Primeiro diretor

```bash
npx tsx scripts/InitialRegistes.ts
```

O script valida os dados, cria o primeiro diretor já ativo e cancela caso já exista um diretor ativo. Depois de rodar, remova `SEED_SENHA` do `.env`.

### Desenvolvimento

```bash
npm run dev
```

### Compilação

```bash
npm run build
```

### Produção

```bash
npm start
```

## Integração com IA

Está prevista uma integração com modelos de IA para extração automática de informações de documentos escolares, retornando os dados estruturados para conferência antes do cadastro.

## Status

Em desenvolvimento.

## Autor
-- Moxtardinha
Projeto pessoal desenvolvido com foco em aprendizado, arquitetura de software e desenvolvimento backend.