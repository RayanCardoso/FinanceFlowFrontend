# FinanceFlow Frontend

Interface web do FinanceFlow em React 19 + TypeScript, com Vite. Conversa com a API do backend (`../backend`).

```
src/
  communication/   tipos das requests e responses da API, por controller (requests/auth, responses/users…)
  services/        chamadas à API (http/apiClient + um serviço por controller) e sessão no sessionStorage
  contexts/        estado global (auth: sessão e token)
  hooks/           hooks reutilizáveis (useFormSubmission)
  components/      componentes por assunto (forms, layout, routing, auth)
  pages/           uma pasta por área (auth, home), uma página por arquivo
  utils/           funções puras (datas em pt-BR)
  config/          variáveis de ambiente
  test/            setup do Vitest e utilitários de teste
```

Nomes de funções, variáveis, pastas e arquivos em inglês; textos da tela em português.

## Pré-requisitos

- Node.js 20.19 ou mais novo (o `.nvmrc` fixa 20.20.1). Com nvm-windows: `nvm use 20.20.1`.
- A API rodando em `http://localhost:5274` (perfil `http` do backend).

## Como rodar

```powershell
npm install
```

```powershell
npm run dev
```

Abra `http://localhost:5173`. Em desenvolvimento, o Vite repassa `/api` para a API, então o backend não precisa de CORS.

Para mudar o destino do proxy ou ligar o login com Google, copie `.env.example` para `.env` (ignorado pelo git) e ajuste:

| Variável | Para quê |
|---|---|
| `API_PROXY_TARGET` | Para onde o `npm run dev` repassa `/api`. Padrão: `http://localhost:5274`. |
| `VITE_API_BASE_URL` | Endereço da API no build de produção. Vazio = mesma origem. |
| `VITE_GOOGLE_CLIENT_ID` | Client ID do Google, o mesmo de `Google:ClientId` na API. Vazio esconde o botão. |

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm test` | Testes (Vitest + Testing Library) |
| `npm run lint` | oxlint |
| `npm run build` | Checagem de tipos e build de produção em `dist/` |

## Fluxo de autenticação

1. **Cadastro** (`/register`) ou **login** (`/login`) chamam a API, que envia um código de 6 dígitos por email.
   Em desenvolvimento, a API usa o provedor `Console`: o código aparece no log da API.
2. **Confirmação** (`/verify-code`) troca o código pelo token de acesso.
3. O token fica no `sessionStorage` (some ao fechar a aba) e a sessão termina sozinha no `expiresAt` do token.
4. A **conta** (`/`) mostra os dados de `GET /api/users/me`. Se a API recusar o token (401), a sessão é encerrada e volta para o login.

Com `VITE_GOOGLE_CLIENT_ID` definido, o botão do Google entra direto, sem código por email.

Os erros da API chegam no formato `{ "errorMessages": [...] }` e aparecem no topo do formulário.
