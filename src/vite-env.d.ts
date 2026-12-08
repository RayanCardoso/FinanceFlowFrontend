/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Endereço da API em produção. Vazio usa a mesma origem (o proxy do Vite em desenvolvimento). */
  readonly VITE_API_BASE_URL?: string
  /** Client ID do Google Identity Services. Vazio esconde o botão do Google. */
  readonly VITE_GOOGLE_CLIENT_ID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
