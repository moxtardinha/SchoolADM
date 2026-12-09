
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

## Funcionalidades planejadas

- [ ] Cadastro e gerenciamento de alunos.
- [ ] Cadastro e gerenciamento de professores.
- [ ] Cadastro e gerenciamento de diretores.
- [ ] Gerenciamento de turmas e vínculos com professores.
- [ ] Registro de frequência dos alunos.
- [ ] Gerenciamento de ocorrências escolares.
- [ ] Autenticação e controle de permissões.
- [ ] Extração de informações de documentos utilizando IA (OCR).

## Estrutura do projeto

```text
src/
├── config/
├── controllers/
├── middlewares/
├── repositories/
├── routes/
├── services/
├── types/
├── utils/
├── app.ts
└── index.ts
```

### Organização

- **Controllers:** recebem e respondem às requisições HTTP.
- **Services:** concentram as regras de negócio.
- **Repositories:** responsáveis pela comunicação com o banco de dados.
- **Types:** definem as interfaces e tipagens utilizadas no projeto.
- **Middlewares:** executam verificações durante o processamento das requisições.
- **Config:** concentra configurações e conexões externas.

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

Crie um arquivo `.env` na raiz do projeto, seguindo o modelo de `.env.example`.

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

Projeto pessoal desenvolvido com foco em aprendizado, arquitetura de software e desenvolvimento backend.
