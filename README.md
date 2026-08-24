# Gardin ERP — Versão Simples

Versão enxuta, focada no essencial: **criar OS, organizar os trabalhos por
status (Aberto / Em andamento / Concluído) e controlar se está pago ou não**.

Sem orçamentos, sem abas separadas por setor, sem anexos, sem checklist —
só o que você realmente usa no dia a dia.

## O que tem

- Login com autenticação real (Supabase Auth)
- Dashboard com indicadores (abertos, em andamento, concluídos, a receber, recebido)
- Clientes (cadastro + busca)
- Ordens de Serviço em quadro (Kanban simples de 3 colunas), criação e detalhe
- Financeiro embutido na própria OS: valor total, valor pago, saldo — e o
  status (Não pago / Pago parcial / Pago) é calculado sozinho
- Identidade visual da Gardin (preto, dourado, branco, logo)

## Passo a passo para colocar no ar

Este é um projeto **novo e separado** do anterior — não reaproveita o banco
de dados nem o repositório antigo, para evitar misturar dados. Siga do zero:

### 1. Criar um novo projeto no Supabase

1. Acesse supabase.com, crie um novo projeto (pode ter o nome que quiser,
   ex: `gardin-erp-simples`).
2. SQL Editor > New query > cole todo o conteúdo de `supabase/schema.sql` > Run.
3. Authentication > Users > Add user > crie seu login (marque "Auto Confirm User").
4. Copie o UID do usuário criado e rode no SQL Editor:
   ```sql
   insert into profiles (id, full_name) values ('UID-AQUI', 'Seu Nome');
   ```
5. Project Settings > API Keys > aba "Legacy" > copie a **Project URL** e a
   **anon public key**.

### 2. Criar um novo repositório no GitHub

1. github.com > + > New repository > nome `gardin-erp-simples` > Create.
2. Add file > Upload files > arraste todo o conteúdo desta pasta (os
   arquivos soltos e as pastas `src`, `public`, `supabase`) > Commit changes.

### 3. Publicar na Vercel

1. vercel.com > Add New > Project > importe `gardin-erp-simples`.
2. Em Environment Variables, adicione:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Deploy.

Pronto — em poucos minutos você tem um link público (tipo
`gardin-erp-simples.vercel.app`), simples e leve.
