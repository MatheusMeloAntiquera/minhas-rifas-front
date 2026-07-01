# Minhas Rifas — Front-end

Interface web em **React + TypeScript + Vite** para consumir a
[`minhas-rifas-api`](../minhas-rifas-api).

## Rodando localmente

Pré-requisitos: Node.js 18+ e a `minhas-rifas-api` rodando (padrão `:8080`).

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — typecheck + build de produção
- `npm run preview` — pré-visualiza o build
- `npm run typecheck` — checagem de tipos

## Estrutura

```
src/
├── api/          # client fetch + módulos por recurso (users, raffles, tickets)
├── components/   # Layout, Modal, ícones e componentes de UI
├── context/      # UserContext (usuário atual via localStorage)
├── lib/          # utilitários de formatação
├── pages/        # uma tela por rota
├── types.ts      # tipos espelhando o domínio da API
├── App.tsx       # rotas
└── main.tsx      # entry point
```
