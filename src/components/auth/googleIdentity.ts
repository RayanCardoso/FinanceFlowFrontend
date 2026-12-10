// Só o pedaço do Google Identity Services (GIS) que o app usa.
interface GoogleCredentialResponse {
  credential: string
}

interface GoogleIdentityServices {
  accounts: {
    id: {
      initialize: (options: { client_id: string; callback: (response: GoogleCredentialResponse) => void }) => void
      renderButton: (
        parent: HTMLElement,
        options: { theme?: string; size?: string; text?: string; shape?: string; width?: number; locale?: string },
      ) => void
    }
  }
}

declare global {
  interface Window {
    google?: GoogleIdentityServices
  }
}

const SCRIPT_URL = 'https://accounts.google.com/gsi/client'

let scriptPromise: Promise<GoogleIdentityServices> | null = null

/** Carrega o script do GIS uma vez só, mesmo com vários botões na tela. */
export function loadGoogleIdentity(): Promise<GoogleIdentityServices> {
  if (window.google) return Promise.resolve(window.google)

  scriptPromise ??= new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = SCRIPT_URL
    script.async = true
    script.onload = () => (window.google ? resolve(window.google) : reject(new Error('GIS não carregou.')))
    script.onerror = () => {
      scriptPromise = null
      script.remove()
      reject(new Error('GIS não carregou.'))
    }
    document.head.appendChild(script)
  })

  return scriptPromise
}
