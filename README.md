# vCard Digital — com Supabase

Sistema completo de cartões digitais (vCard) com QR Code, integrado ao Supabase
para banco de dados e armazenamento de fotos.

## Stack

- Next.js 15 (App Router)
- TypeScript + Tailwind CSS
- Supabase (Postgres + Storage)
- `react-qr-code` + `qrcode` (geração)
- Framer Motion (animações)

## Setup

1. Instalar deps:
   ```bash
   npm install
   ```

2. O arquivo `.env.local` já vem preenchido com as chaves do projeto Supabase
   `tnijbklpuukvezuhfszy`. Se quiser usar outro projeto, edite:
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```

3. Rodar:
   ```bash
   npm run dev
   ```

## Rotas

- `/` — home
- `/criar` — formulário (nome, telefone, secretaria, foto)
- `/lista` — todos os cartões cadastrados
- `/card/[id]` — vCard público em tela cheia (destino do QR)

## Banco de dados

Tabela `public.employees`:

| Coluna | Tipo | Notas |
|---|---|---|
| id | uuid | PK, default `gen_random_uuid()` |
| name | text | obrigatório |
| phone | text | obrigatório |
| department | text | obrigatório |
| photo_url | text | URL pública da foto no Storage |
| created_at | timestamptz | default `now()` |

Bucket `employee-photos` (público, máx 5MB, JPG/PNG/WEBP).

## Segurança — IMPORTANTE

As policies atuais permitem **qualquer pessoa** criar, listar, ver e excluir
cartões. Isso é apropriado para protótipo, mas **antes de ir para produção**:

1. Ative Supabase Auth (email/magic link)
2. Substitua as policies de INSERT/DELETE para exigir usuário autenticado:
   ```sql
   drop policy "Public insert employees" on public.employees;
   create policy "Authed insert employees"
     on public.employees for insert
     to authenticated with check (true);

   drop policy "Public delete employees" on public.employees;
   create policy "Authed delete employees"
     on public.employees for delete
     to authenticated using (true);
   ```
3. Mesma coisa para o bucket de fotos (INSERT e DELETE só para autenticados).
4. Mantenha SELECT público em `employees` (qualquer pessoa que escanear o QR
   precisa ver o vCard).

## Estrutura

```
app/
  page.tsx              Home
  criar/page.tsx        Formulário de criação
  lista/page.tsx        Lista dos cartões
  card/[id]/page.tsx    vCard tela cheia (Server Component)
components/
  VCard.tsx             Layout do cartão
  PhotoUpload.tsx       Upload com compressão (máx 800px JPEG)
  QRSuccessModal.tsx    Modal pós-criação com QR
lib/
  supabase.ts           Cliente Supabase
  employees.ts          CRUD + helpers
```

## Fluxo

1. Usuário acessa `/criar`, preenche form e envia
2. `PhotoUpload` redimensiona/comprime a foto no client (canvas)
3. `saveEmployee()`:
   - Faz upload do blob no bucket `employee-photos`
   - Pega a URL pública
   - Insere a linha em `employees` com `photo_url`
4. Modal abre exibindo o QR Code apontando para `${origin}/card/${id}`
5. Servidor imprime o QR no crachá físico
6. Quem escanear vê o vCard tela cheia
