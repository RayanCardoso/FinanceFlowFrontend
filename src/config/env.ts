export const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '')

export const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim() ?? ''
