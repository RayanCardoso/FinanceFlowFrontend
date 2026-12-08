const BRAZIL_COUNTRY_CODE = '55'

/**
 * Converte o que a pessoa digitou para E.164, o formato que a API exige.
 * Sem "+" (ou "00") no início, o número é tratado como brasileiro: DDD + número.
 */
export function toE164Phone(input: string): string {
  const trimmed = input.trim()
  if (trimmed === '') return ''

  const digits = trimmed.replace(/\D/g, '')

  if (trimmed.startsWith('+')) return `+${digits}`
  if (trimmed.startsWith('00')) return `+${digits.slice(2)}`

  return `+${BRAZIL_COUNTRY_CODE}${digits}`
}
