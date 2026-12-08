import { describe, expect, it } from 'vitest'
import { toE164Phone } from './phone'

describe('toE164Phone', () => {
  it.each([
    ['(11) 98765-4321', '+5511987654321'],
    ['11987654321', '+5511987654321'],
    ['+55 11 98765-4321', '+5511987654321'],
    ['+1 (415) 555-0100', '+14155550100'],
    ['0044 20 7946 0958', '+442079460958'],
  ])('converte "%s" para %s', (input, expected) => {
    expect(toE164Phone(input)).toBe(expected)
  })

  it('devolve vazio quando nada foi digitado, para a API responder "celular obrigatório"', () => {
    expect(toE164Phone('   ')).toBe('')
  })
})
