# Personal Portfolio

Aplicação web full-stack para portfólio profissional e painel administrativo, desenvolvida com Next.js (App Router), TypeScript, Tailwind CSS, Prisma ORM (PostgreSQL) e armazenamento de objetos compatível com S3 (MinIO).

## Visão Geral

O projeto é composto por duas superfícies principais:

- **Portfólio Público (`/`)**: apresenta informações profissionais, stack de tecnologias, projetos em destaque, certificações com busca e filtragem, download de currículo em PDF e formulário de contato. Inclui modo de manutenção configurável pelo painel.
- **Painel Administrativo (`/dashboard`)**: protegido por autenticação JWT via cookie `httpOnly`, permite gerenciar configurações gerais, alternar o modo de manutenção e realizar operações de criação, edição, exclusão e reordenamento (drag-and-drop) de projetos, habilidades e certificados.

## Stack Tecnológica

- **Framework**: Next.js 16 (App Router, Server Components, Server Actions, ISR)
- **Linguagem**: TypeScript 5
- **Interface**: React 19, Tailwind CSS v4, `next/font/google` (Space Grotesk e JetBrains Mono), React Icons, Sonner
- **Estado e Formulários**: TanStack React Query v5, React Hook Form, Zod
- **Banco de Dados**: PostgreSQL com Prisma ORM v6
- **Armazenamento de Mídia**: MinIO (S3-compatible) com URLs pré-assinadas
- **Autenticação**: JWT (`jose`) com cookies `httpOnly` e proteção de rotas em `src/proxy.ts`
- **E-mail**: Nodemailer via SMTP

## Arquitetura do Projeto

O código-fonte em `src/` segue uma organização **feature-based** combinada com separação de responsabilidades (SOLID):

```text
src/
├── app/                  # Rotas App Router, layouts, páginas e Route Handlers (/api/*)
├── features/             # Domínios de negócio autocontidos
│   ├── auth/             # Hooks e schemas de autenticação
│   ├── certificates/     # Actions, services, schemas e componentes de certificados
│   ├── contact/          # Hooks e schemas do formulário de contato
│   ├── dashboard/        # Shell do painel, utilitários e reordenamento
│   ├── portfolio/        # Seções públicas, SSR/ISR e agregação de dados
│   ├── projects/         # Actions, services, schemas e componentes de projetos
│   ├── settings/         # Actions, services, schemas e aba de configurações
│   └── skills/           # Actions, services, schemas e componentes de habilidades
├── infra/                # Adaptadores de infraestrutura (singletons e clientes externos)
│   ├── auth/             # Assinatura e verificação de tokens JWT
│   ├── db/               # Instância singleton do Prisma Client
│   ├── mail/             # Transporter SMTP reutilizável
│   └── storage/          # Provedor MinIO implementando StorageProvider
├── shared/               # Contexts, providers e contratos de tipos compartilhados
└── proxy.ts              # Middleware de autorização para rotas privadas e APIs
```

### Decisões Técnicas e Performance

- **Renderização Híbrida (ISR + Hydration)**: a página inicial (`/`) é um Server Component com revalidação configurada (`revalidate = 300`), hidratando o estado inicial no cliente via React Query e invalidando o cache sob demanda (`revalidateTag`) após mutações no painel.
- **Consultas Otimizadas no PostgreSQL**: uso de `Promise.all` para carregamento paralelo na camada de serviço, índices em `order` (`@@index([order])`), projeções mínimas (`select`) em verificações de existência e `prisma.$transaction` para reordenamento atômico em lote.
- **Carregamento Sob Demanda**: as abas do painel administrativo são carregadas dinamicamente com `next/dynamic`, reduzindo o JavaScript inicial.
- **Otimização de Mídia e Fontes**: fontes carregadas via `next/font/google` sem bloqueio de renderização e imagens renderizadas com `next/image`.

## Modelo de Dados

Definido em `prisma/schema.prisma`:

- **Settings**: configurações globais (`id = "main"`), links sociais, e-mail, telefone, chave do currículo e flag `maintenance`.
- **Project**: título, descrição, URLs de produção e repositório, tecnologias (`String[]`), imagem e ordenação.
- **Skills**: nome, descrição, ícone/imagem e ordenação.
- **Certificates**: título, instituição, descrição, data de emissão, status (`completed`), tecnologias, URL da credencial e ordenação.

## Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com base no `.env.example` e configure as variáveis abaixo:

```env
# Banco de Dados (PostgreSQL)
DATABASE_URL="postgresql://user:password@localhost:5432/portfolio?schema=public"

# Aplicação
NEXT_PUBLIC_SITE_URL="http://localhost:3000"

# Autenticação Administrativa
LOGIN_USER="admin"
LOGIN_PASS="sua-senha-segura"
JWT_SECRET="sua-chave-secreta-jwt"

# Armazenamento MinIO / S3
MINIO_SERVER_URL="https://seu-endpoint-minio"
MINIO_ROOT_USER="sua-access-key"
MINIO_ROOT_PASSWORD="sua-secret-key"
MINIO_BUCKET="portfolio"

# SMTP (Formulário de Contato)
SMTP_HOST="smtp.exemplo.com"
SMTP_PORT="587"
SMTP_USER="seu-usuario-smtp"
SMTP_PASS="sua-senha-smtp"
CONTACT_EMAIL="destino@exemplo.com"
```

## Como Executar Localmente

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Gere o Prisma Client e aplique o schema no PostgreSQL:

   ```bash
   npx prisma generate
   npx prisma db push
   ```

3. (Opcional) Execute o seed inicial para criar o registro padrão de configurações:

   ```bash
   npx prisma db seed
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

## Scripts Disponíveis

- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run build`: gera o build otimizado de produção.
- `npm run start`: inicia o servidor de produção.
- `npm run lint`: executa a verificação do ESLint.
